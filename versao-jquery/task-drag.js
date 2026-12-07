
function setupTaskDrag(board, moveTask) {

    // CONFIGURAÇÕES

    const MOUSE_THRESHOLD = 6;
    const TOUCH_THRESHOLD = 10;
    const LONG_PRESS_TIME = 450;

    let drag = null;
    let longPressTimer = null;
    let scrollFrame = null;
    let suppressClickUntil = 0;


    // IDENTIFICAÇÃO DO CARTÃO

    function getCard(target) {

        if (target.closest(".task-actions, .task-move-menu")) {
            return null;
        }

        return target.closest(".task-card");
    }

    function canDrag() {

        const visibleColumns = board.querySelectorAll(
            ".kanban-column:not([hidden])"
        );

        return visibleColumns.length > 1;
    }


    // PREPARAÇÃO DO ARRASTE

    function prepareDrag(card, x, y, inputType, inputId) {

        const rect = card.getBoundingClientRect();

        drag = {
            card: card,
            taskId: card.dataset.id,
            originalColumn: card.closest(".kanban-column"),
            inputType: inputType,
            inputId: inputId,
            startX: x,
            startY: y,
            x: x,
            y: y,
            offsetX: x - rect.left,
            offsetY: y - rect.top,
            width: rect.width,
            active: false,
            ghost: null,
            targetColumn: null
        };
    }


    // INICIAR ARRASTE

    function startDrag() {

        if (!drag || drag.active) {
            return;
        }

        drag.active = true;

        const ghost = drag.card.cloneNode(true);

        ghost.classList.add("drag-ghost");

        ghost.removeAttribute("id");

        ghost.querySelectorAll("[id]").forEach(function (element) {
            element.removeAttribute("id");
        });

        ghost.setAttribute("aria-hidden", "true");
        ghost.setAttribute("inert", "");

        ghost.style.width = drag.width + "px";

        document.body.appendChild(ghost);

        drag.ghost = ghost;

        drag.card.classList.add("drag-source");

        document.body.classList.add("is-dragging");

        window.getSelection()?.removeAllRanges();

        updateDrag(drag.x, drag.y);

        autoScroll();
    }


    // IDENTIFICAR COLUNA DE DESTINO

    function getTargetColumn(x, y) {

        const element = document.elementFromPoint(x, y);

        const column = element?.closest(".kanban-column");

        if (
            !column ||
            !board.contains(column) ||
            column.hidden ||
            column === drag.originalColumn
        ) {
            return null;
        }

        return column;
    }

    function clearDropTargets() {

        board.querySelectorAll(".drag-target")
            .forEach(function (column) {

                column.classList.remove("drag-target");
            });
    }


    // ATUALIZAR POSIÇÃO

    function updateDrag(x, y) {

        if (!drag) {
            return;
        }

        drag.x = x;
        drag.y = y;

        if (!drag.active) {
            return;
        }

        drag.ghost.style.left =
            (x - drag.offsetX) + "px";

        drag.ghost.style.top =
            (y - drag.offsetY) + "px";

        const targetColumn = getTargetColumn(x, y);

        if (targetColumn !== drag.targetColumn) {

            clearDropTargets();

            drag.targetColumn = targetColumn;

            if (targetColumn) {

                targetColumn.classList.add("drag-target");
            }
        }
    }


    // ROLAGEM AUTOMÁTICA

    function autoScroll() {

        if (!drag || !drag.active) {
            return;
        }

        const edge = 80;
        const maxSpeed = 18;

        let speed = 0;

        if (drag.y < edge) {

            speed = -maxSpeed * (edge - drag.y) / edge;

        } else if (drag.y > window.innerHeight - edge) {

            speed = maxSpeed *
                (drag.y - (window.innerHeight - edge)) / edge;
        }

        speed = Math.max(
            -maxSpeed,
            Math.min(maxSpeed, speed)
        );

        if (speed !== 0) {

            window.scrollBy(0, speed);

            updateDrag(drag.x, drag.y);
        }

        scrollFrame = requestAnimationFrame(autoScroll);
    }


    // FINALIZAR ARRASTE

     // ANIMAÇÃO DE ENCAIXE E RETORNO

    function animateGhost(ghost, destinationCard) {

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (
            !ghost ||
            !destinationCard ||
            !destinationCard.isConnected ||
            reducedMotion ||
            typeof ghost.animate !== "function"
        ) {

            ghost?.remove();

            return;
        }

        const destination =
            destinationCard.getBoundingClientRect();

        const currentLeft = parseFloat(ghost.style.left);
        const currentTop = parseFloat(ghost.style.top);

        const distanceX = destination.left - currentLeft;
        const distanceY = destination.top - currentTop;

        const scaleX = destination.width / ghost.offsetWidth;
        const scaleY = destination.height / ghost.offsetHeight;

        const animation = ghost.animate(

            [
                {
                    transform: "rotate(-3deg) scale(1.02)",
                    opacity: 1
                },

                {
                    transform:
                        `translate(${distanceX}px, ${distanceY}px)
                         rotate(0deg)
                         scale(${scaleX}, ${scaleY})`,

                    opacity: 0
                }
            ],

            {
                duration: 240,
                easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
                fill: "forwards"
            }
        );

        animation.finished.then(
            () => ghost.remove(),
            () => ghost.remove()
        );
    }


    // FINALIZAR ARRASTE

    function finishDrag(cancelled = false) {

        clearTimeout(longPressTimer);
        longPressTimer = null;

        if (scrollFrame !== null) {

            cancelAnimationFrame(scrollFrame);

            scrollFrame = null;
        }

        if (!drag) {
            return;
        }

        const currentDrag = drag;

        drag = null;

        if (!currentDrag.active) {
            return;
        }

        suppressClickUntil = performance.now() + 450;

        currentDrag.card.classList.remove("drag-source");

        document.body.classList.remove("is-dragging");

        clearDropTargets();

        let destinationCard = currentDrag.card;

        if (!cancelled && currentDrag.targetColumn) {

            const newStatus =
                currentDrag.targetColumn.dataset.status;

            const moved = moveTask(
                currentDrag.taskId,
                newStatus
            );

            if (moved) {

                destinationCard = Array.from(
                    board.querySelectorAll(".task-card")
                ).find(function (card) {

                    return card.dataset.id ===
                           currentDrag.taskId;
                });
            }
        }

        animateGhost(
            currentDrag.ghost,
            destinationCard
        );
    }

    // MOVIMENTAÇÃO COM MOUSE

    board.addEventListener("pointerdown", function (event) {

        if (
            event.pointerType !== "mouse" &&
            event.pointerType !== "pen"
        ) {
            return;
        }

        if (event.button !== 0 || drag) {
            return;
        }

        suppressClickUntil = 0;

        const card = getCard(event.target);

        if (!card || !canDrag()) {
            return;
        }

        prepareDrag(
            card,
            event.clientX,
            event.clientY,
            "pointer",
            event.pointerId
        );
    });

    document.addEventListener("pointermove", function (event) {

        if (
            !drag ||
            drag.inputType !== "pointer" ||
            drag.inputId !== event.pointerId
        ) {
            return;
        }

        if (event.buttons === 0) {

            finishDrag(true);

            return;
        }

        updateDrag(event.clientX, event.clientY);

        const distance = Math.hypot(
            event.clientX - drag.startX,
            event.clientY - drag.startY
        );

        if (!drag.active && distance >= MOUSE_THRESHOLD) {

            startDrag();
        }

        if (drag.active && event.cancelable) {

            event.preventDefault();
        }
    });

    document.addEventListener("pointerup", function (event) {

        if (
            !drag ||
            drag.inputType !== "pointer" ||
            drag.inputId !== event.pointerId
        ) {
            return;
        }

        updateDrag(event.clientX, event.clientY);

        finishDrag();
    });

    document.addEventListener("pointercancel", function (event) {

        if (
            drag?.inputType === "pointer" &&
            drag.inputId === event.pointerId
        ) {
            finishDrag(true);
        }
    });


    // TOQUE PROLONGADO NO MOBILE

    board.addEventListener("touchstart", function (event) {

        if (drag) {

            finishDrag(true);

            return;
        }

        suppressClickUntil = 0;

        const card = getCard(event.target);

        if (
            !card ||
            !canDrag() ||
            event.touches.length !== 1
        ) {
            return;
        }

        const touch = event.touches[0];

        prepareDrag(
            card,
            touch.clientX,
            touch.clientY,
            "touch",
            touch.identifier
        );

        longPressTimer = setTimeout(function () {

            startDrag();

        }, LONG_PRESS_TIME);

    }, { passive: true });

    document.addEventListener("touchmove", function (event) {

        if (!drag || drag.inputType !== "touch") {
            return;
        }

        if (event.touches.length !== 1) {

            finishDrag(true);

            return;
        }

        const touch = Array.from(event.touches).find(
            function (item) {

                return item.identifier === drag.inputId;
            }
        );

        if (!touch) {
            return;
        }

        if (!drag.active) {

            const distance = Math.hypot(
                touch.clientX - drag.startX,
                touch.clientY - drag.startY
            );

            if (distance > TOUCH_THRESHOLD) {

                finishDrag(true);

                return;
            }

        } else if (event.cancelable) {

            event.preventDefault();
        }

        updateDrag(touch.clientX, touch.clientY);

    }, { passive: false });

    document.addEventListener("touchend", function (event) {

        if (!drag || drag.inputType !== "touch") {
            return;
        }

        const touch = Array.from(event.changedTouches).find(
            function (item) {

                return item.identifier === drag.inputId;
            }
        );

        if (!touch) {
            return;
        }

        if (drag.active && event.cancelable) {

            event.preventDefault();
        }

        updateDrag(touch.clientX, touch.clientY);

        finishDrag();

    }, { passive: false });

    document.addEventListener("touchcancel", function () {

        if (drag?.inputType === "touch") {

            finishDrag(true);
        }
    });


    // EVITAR CONFLITO COM O CLIQUE SIMPLES

    document.addEventListener("click", function (event) {

        if (
            event.detail !== 0 &&
            board.contains(event.target) &&
            performance.now() < suppressClickUntil
        ) {

            event.preventDefault();

            event.stopImmediatePropagation();

            suppressClickUntil = 0;
        }

    }, true);


    // IMPEDIR ARRASTE NATIVO DO NAVEGADOR

    board.addEventListener("dragstart", function (event) {

        if (event.target.closest(".task-card")) {

            event.preventDefault();
        }
    });

    board.addEventListener("contextmenu", function (event) {

        if (drag?.inputType === "touch") {

            event.preventDefault();
        }
    });


    // CANCELAMENTO DO ARRASTE

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" && drag) {

            finishDrag(true);
        }
    });

    window.addEventListener("blur", function () {

        finishDrag(true);
    });

}
