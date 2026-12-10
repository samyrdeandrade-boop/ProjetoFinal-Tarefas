
import { useEffect, useLayoutEffect, useRef } from "react";
import { flushSync } from "react-dom";

export default function useTaskDrag(boardRef, onMove) {

    const moveRef = useRef(onMove);

    useLayoutEffect(() => {
        moveRef.current = onMove;
    }, [onMove]);

    useEffect(() => {

        const board = boardRef.current;

        if (!board) return;

        const MOUSE_THRESHOLD = 6;
        const TOUCH_THRESHOLD = 10;
        const LONG_PRESS_TIME = 450;

        const controller = new AbortController();
        const ghosts = new Set();

        let drag = null;
        let longPressTimer = null;
        let scrollFrame = null;
        let suppressClickUntil = 0;

        // REGISTRO DOS EVENTOS

        function listen(target, event, handler, options = {}) {
            target.addEventListener(event, handler, {
                ...options,
                signal: controller.signal
            });
        }

        // IDENTIFICAÇÃO DO CARTÃO

        function getCard(target) {
            if (!(target instanceof Element)) return null;

            if (target.closest(".task-actions, .task-move-menu")) {
                return null;
            }

            return target.closest(".task-card");
        }

        function canDrag() {
            return board.querySelectorAll(
                ".kanban-column:not([hidden])"
            ).length > 1;
        }

        // PREPARAÇÃO DO ARRASTE

        function prepareDrag(card, x, y, inputType, inputId) {

            const rect = card.getBoundingClientRect();

            drag = {
                card,
                taskId: card.dataset.id,
                originalColumn: card.closest(".kanban-column"),
                inputType,
                inputId,
                startX: x,
                startY: y,
                x,
                y,
                offsetX: x - rect.left,
                offsetY: y - rect.top,
                width: rect.width,
                active: false,
                ghost: null,
                targetColumn: null
            };
        }

        // INICIAR EFEITO POST-IT

        function startDrag() {
            if (!drag || drag.active || !canDrag()) return;

            drag.active = true;

            const ghost = drag.card.cloneNode(true);

            ghost.classList.add("drag-ghost");
            ghost.classList.remove("drag-source");

            ghost.removeAttribute("id");

            ghost.querySelectorAll("[id]").forEach(element => {
                element.removeAttribute("id");
            });

            ghost.querySelectorAll(".task-move-menu").forEach(menu => {
                menu.hidden = true;
            });

            ghost.setAttribute("aria-hidden", "true");
            ghost.inert = true;

            ghost.style.width = `${drag.width}px`;

            document.body.appendChild(ghost);

            ghosts.add(ghost);

            drag.ghost = ghost;

            drag.card.classList.add("drag-source");

            document.body.classList.add("is-dragging");

            window.getSelection()?.removeAllRanges();

            updateDrag(drag.x, drag.y);

            autoScroll();
        }

        // IDENTIFICAÇÃO DA COLUNA DE DESTINO

        function clearDropTargets() {
            board.querySelectorAll(".drag-target").forEach(column => {
                column.classList.remove("drag-target");
            });
        }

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

        // MOVIMENTAÇÃO DO POST-IT

        function updateDrag(x, y) {
            if (!drag?.active) return;

            drag.x = x;
            drag.y = y;

            drag.ghost.style.left = `${x - drag.offsetX}px`;

            drag.ghost.style.top = `${y - drag.offsetY}px`;

            clearDropTargets();

            drag.targetColumn = getTargetColumn(x, y);

            drag.targetColumn?.classList.add("drag-target");
        }

        // ROLAGEM AUTOMÁTICA

        function autoScroll() {
            if (!drag?.active) return;

            const edge = 80;
            const maxSpeed = 18;

            let speed = 0;

            if (drag.y < edge) {
                speed = -maxSpeed * (1 - drag.y / edge);
            } else if (drag.y > window.innerHeight - edge) {
                speed = maxSpeed *
                    (1 - (window.innerHeight - drag.y) / edge);
            }

            speed = Math.max(-maxSpeed, Math.min(maxSpeed, speed));

            if (speed !== 0) {

                window.scrollBy(0, speed);

                updateDrag(drag.x, drag.y);
            }

            scrollFrame = requestAnimationFrame(autoScroll);
        }

        // REMOÇÃO DO CARTÃO FLUTUANTE

        function removeGhost(ghost) {
            ghost?.remove();
            ghosts.delete(ghost);
        }

        // ANIMAÇÃO DE ENCAIXE

        function animateGhost(ghost, destinationCard) {

            const reducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            if (
                !ghost ||
                !destinationCard?.isConnected ||
                reducedMotion ||
                typeof ghost.animate !== "function"
            ) {
                removeGhost(ghost);
                return;
            }

            const destination = destinationCard.getBoundingClientRect();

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
                        transform: `
                            translate(${distanceX}px, ${distanceY}px)
                            rotate(0deg)
                            scale(${scaleX}, ${scaleY})
                        `,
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
                () => removeGhost(ghost),
                () => removeGhost(ghost)
            );
        }

        // FINALIZAÇÃO DO ARRASTE

        function finishDrag(cancelled = false, animate = true) {

            clearTimeout(longPressTimer);
            longPressTimer = null;

            if (scrollFrame !== null) {
                cancelAnimationFrame(scrollFrame);
                scrollFrame = null;
            }

            if (!drag) return;

            const currentDrag = drag;

            drag = null;

            if (!currentDrag.active) return;

            suppressClickUntil = performance.now() + 450;

            currentDrag.card.classList.remove("drag-source");

            document.body.classList.remove("is-dragging");

            clearDropTargets();

            try {

                if (
                    !cancelled &&
                    currentDrag.targetColumn &&
                    canDrag()
                ) {
                    const newStatus =
                        currentDrag.targetColumn.dataset.status;

                    flushSync(() => {
                        moveRef.current(
                            currentDrag.taskId,
                            newStatus
                        );
                    });
                }

            } finally {

                const destinationCard = Array.from(
                    board.querySelectorAll(".task-card")
                ).find(card =>
                    card.dataset.id === currentDrag.taskId
                );

                if (animate) {
                    animateGhost(
                        currentDrag.ghost,
                        destinationCard
                    );
                } else {
                    removeGhost(currentDrag.ghost);
                }
            }
        }

        // MOUSE E CANETA

        listen(board, "pointerdown", event => {

            if (
                event.pointerType === "touch" ||
                event.button !== 0 ||
                drag
            ) return;

            suppressClickUntil = 0;

            const card = getCard(event.target);

            if (!card || !canDrag()) return;

            prepareDrag(
                card,
                event.clientX,
                event.clientY,
                "pointer",
                event.pointerId
            );
        });

        listen(document, "pointermove", event => {

            if (
                drag?.inputType !== "pointer" ||
                drag.inputId !== event.pointerId
            ) return;

            drag.x = event.clientX;
            drag.y = event.clientY;

            const distance = Math.hypot(
                drag.x - drag.startX,
                drag.y - drag.startY
            );

            if (!drag.active && distance >= MOUSE_THRESHOLD) {
                startDrag();
            }

            if (drag.active) {
                event.preventDefault();
                updateDrag(event.clientX, event.clientY);
            }
        });

        listen(document, "pointerup", event => {

            if (
                drag?.inputType !== "pointer" ||
                drag.inputId !== event.pointerId
            ) return;

            updateDrag(event.clientX, event.clientY);

            finishDrag();
        });

        listen(document, "pointercancel", event => {
            if (
                drag?.inputType === "pointer" &&
                drag.inputId === event.pointerId
            ) {
                finishDrag(true);
            }
        });

        // DISPOSITIVOS MÓVEIS

        listen(board, "touchstart", event => {

            if (event.touches.length !== 1 || drag) return;

            suppressClickUntil = 0;

            const card = getCard(event.target);

            if (!card || !canDrag()) return;

            const touch = event.changedTouches[0];

            prepareDrag(
                card,
                touch.clientX,
                touch.clientY,
                "touch",
                touch.identifier
            );

            longPressTimer = setTimeout(
                startDrag,
                LONG_PRESS_TIME
            );

        }, { passive: true });

        listen(document, "touchmove", event => {

            if (drag?.inputType !== "touch") return;

            if (event.touches.length !== 1) {
                finishDrag(true);
                return;
            }

            const touch = Array.from(event.touches).find(
                item => item.identifier === drag.inputId
            );

            if (!touch) return;

            drag.x = touch.clientX;
            drag.y = touch.clientY;

            const distance = Math.hypot(
                drag.x - drag.startX,
                drag.y - drag.startY
            );

            if (!drag.active && distance > TOUCH_THRESHOLD) {

                finishDrag(true);

                return;
            }

            if (drag.active) {

                if (event.cancelable) {
                    event.preventDefault();
                }

                updateDrag(touch.clientX, touch.clientY);
            }

        }, { passive: false });

        listen(document, "touchend", event => {

            if (drag?.inputType !== "touch") return;

            const touch = Array.from(event.changedTouches).find(
                item => item.identifier === drag.inputId
            );

            if (!touch) return;

            if (drag.active) {

                if (event.cancelable) {
                    event.preventDefault();
                }

                updateDrag(touch.clientX, touch.clientY);
            }

            finishDrag();

        }, { passive: false });

        listen(document, "touchcancel", () => {
            if (drag?.inputType === "touch") {
                finishDrag(true);
            }
        });

        // IMPEDIR CLIQUE ACIDENTAL APÓS O ARRASTE

        listen(document, "click", event => {

            if (
                event.detail !== 0 &&
                board.contains(event.target) &&
                performance.now() < suppressClickUntil
            ) {
                event.preventDefault();
                event.stopImmediatePropagation();
            }

        }, { capture: true });

        // PROTEÇÕES ADICIONAIS

        listen(board, "dragstart", event => {
            event.preventDefault();
        });

        listen(board, "contextmenu", event => {
            if (drag?.inputType === "touch") {
                event.preventDefault();
            }
        });

        listen(document, "keydown", event => {
            if (event.key === "Escape" && drag) {
                finishDrag(true);
            }
        });

        listen(window, "blur", () => finishDrag(true));

        // CLEANUP DO REACT

        return () => {

            controller.abort();

            finishDrag(true, false);

            ghosts.forEach(ghost => ghost.remove());

            ghosts.clear();
        };

    }, [boardRef]);
}
