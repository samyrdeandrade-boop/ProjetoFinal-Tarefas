
$(function () {

    // MODELO DE DADOS

    const STORAGE_KEY = "taskflow-pro-jquery-tasks";

    const priorities = {
        high: "Alta",
        medium: "Média",
        low: "Baixa"
    };

    const statuses = [
        "todo",
        "progress",
        "completed"
    ];

    const statusLabels = {
        todo: "Por Fazer",
        progress: "Em Progresso",
        completed: "Concluída"
    };


    // ESTADO DOS FILTROS

    let activeStatusFilter = "all";


    // LOCAL STORAGE

    let storageAvailable = true;

    function loadTasks() {

        try {

            const savedTasks = localStorage.getItem(STORAGE_KEY);

            if (savedTasks === null) {
                return [];
            }

            const parsedTasks = JSON.parse(savedTasks);

            if (!Array.isArray(parsedTasks)) {
                throw new Error("Formato de dados inválido.");
            }

            return parsedTasks;

        } catch (error) {

            console.error("Erro ao recuperar tarefas:", error);

            storageAvailable = false;

            notifyError(
                "Não foi possível recuperar as tarefas guardadas."
            );

            return [];
        }
    }

    function saveTasks(taskList) {

        if (!storageAvailable) {
            notifyError("O armazenamento não está disponível.");
            return false;
        }

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(taskList)
            );

            return true;

        } catch (error) {

            console.error("Erro ao guardar tarefas:", error);

            notifyError(
                "Não foi possível guardar as alterações. Tente novamente."
            );

            return false;
        }
    }

    let tasks = loadTasks();

    let editingTaskId = null;

    let viewingTaskId = null;


    // DATA E HORA

    function updateDateTime() {

        const now = new Date();

        const time = now.toLocaleTimeString("pt-BR", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });

        const date = now.toLocaleDateString("pt-BR", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        $("#clock").text(time);
        $("#date").text(date);
    }

    updateDateTime();

    setInterval(updateDateTime, 1000);

    // VERIFICAR CONCLUSÃO DE TODAS AS TAREFAS

    function areAllTasksCompleted(taskList) {

        return taskList.length > 0 &&
            taskList.every(function (task) {

                return task.status === "completed";
            });
    }

    function getCompletionNotification(action, updatedTasks) {

        const wasCompleted = areAllTasksCompleted(tasks);

        const isCompleted = areAllTasksCompleted(updatedTasks);

        if (
            (action === "completed" || action === "created") &&
            !wasCompleted &&
            isCompleted
        ) {

            return "allCompleted";
        }

        return action;
    }

    // ATUALIZAÇÃO DOS DADOS

    function updateTasks(updatedTasks) {

        if (!saveTasks(updatedTasks)) {
            return false;
        }

        tasks = updatedTasks;

        renderTasks();
        updateSummary();

        return true;
    }


    // MODAL DE CRIAÇÃO E EDIÇÃO

    const taskModal = $("#task-modal")[0];

    function resetTaskForm() {

        $("#task-form")[0].reset();
        $("#task-title")[0].setCustomValidity("");
    }

    function openTaskModal() {

        editingTaskId = null;

        resetTaskForm();

        $("#modal-title").text("Nova tarefa");

        $("#task-form button[type='submit']")
            .text("Guardar tarefa");

        taskModal.showModal();
    }

    function openEditModal(taskId) {

        const task = tasks.find(function (item) {
            return item.id === taskId;
        });

        if (!task) {
            return;
        }

        resetTaskForm();

        editingTaskId = task.id;

        $("#modal-title").text("Editar tarefa");

        $("#task-title").val(task.title);
        $("#task-description").val(task.description);
        $("#task-priority").val(task.priority);
        $("#task-status").val(task.status);

        $("#task-form button[type='submit']")
            .text("Guardar alterações");

        taskModal.showModal();
    }

    function closeTaskModal() {

        taskModal.close();
    }

    taskModal.addEventListener("close", function () {

        editingTaskId = null;
    });

    $("#new-task").on("click", openTaskModal);

    $("#close-modal, #cancel-task").on("click", closeTaskModal);


    // MODAL DE DETALHES

    const detailsModal = $("#details-modal")[0];

    function openDetailsModal(taskId) {

        const task = tasks.find(function (item) {
            return item.id === taskId;
        });

        if (!task || detailsModal.open) {
            return;
        }

        viewingTaskId = task.id;

        $("#details-title").text(task.title);

        $("#details-description").text(
            task.description || "Nenhuma descrição informada."
        );

        $("#details-priority")
            .removeClass(
                "priority-high priority-medium priority-low"
            )
            .addClass("priority-" + task.priority)
            .text("Prioridade " + priorities[task.priority]);

        $("#details-status")
            .removeClass(
                "details-status-todo " +
                "details-status-progress " +
                "details-status-completed"
            )
            .addClass("details-status-" + task.status)
            .text(statusLabels[task.status]);

        closeMoveMenus();

        $(".task-card").filter(function () {
            return $(this).attr("data-id") === taskId;
        }).find(".task-title-button").trigger("focus");

        detailsModal.showModal();
    }

    function closeDetailsModal() {

        detailsModal.close();
    }

    detailsModal.addEventListener("close", function () {

        viewingTaskId = null;
    });

    $("#close-details, #details-back").on(
        "click",
        closeDetailsModal
    );

    $("#details-edit").on("click", function () {

        const taskId = viewingTaskId;

        if (taskId === null) {
            return;
        }

        closeDetailsModal();

        openEditModal(taskId);
    });

    $("#details-delete").on("click", function () {

        if (viewingTaskId !== null) {

            deleteTask(viewingTaskId);
        }
    });


    // CRIAÇÃO E EDIÇÃO DE TAREFAS

    $("#task-title").on("input", function () {

        this.setCustomValidity("");
    });

    $("#task-form").on("submit", function (event) {

        event.preventDefault();

        const title = $("#task-title").val().trim();
        const description = $("#task-description").val().trim();
        const priority = $("#task-priority").val();
        const status = $("#task-status").val();

        if (!title) {

            $("#task-title")[0].setCustomValidity(
                "Informe o título da tarefa."
            );

            $("#task-title")[0].reportValidity();

            return;
        }

        const task = {
            id: editingTaskId ?? crypto.randomUUID(),
            title: title,
            description: description,
            priority: priority,
            status: status
        };

        let updatedTasks;

        if (editingTaskId !== null) {

            updatedTasks = tasks.map(function (item) {

                if (item.id === editingTaskId) {
                    return task;
                }

                return item;
            });

        } else {

            updatedTasks = [...tasks, task];
        }

        const previousTask = tasks.find(function (item) {

            return item.id === editingTaskId;
        });

        let action = "created";

        if (previousTask) {

            action = "edited";

            if (
                previousTask.status !== "completed" &&
                task.status === "completed"
            ) {

                action = "completed";
            }
        }

        const notificationAction = getCompletionNotification(
            action,
            updatedTasks
        );

        if (updateTasks(updatedTasks)) {

            closeTaskModal();

            notifyTask(notificationAction);
        }
            });


    // EXCLUSÃO DE TAREFAS

    const deleteModal = $("#delete-modal")[0];

    let pendingDeleteId = null;

    function deleteTask(taskId) {

        const task = tasks.find(function (item) {

            return item.id === taskId;
        });

        if (!task || deleteModal.open) {
            return;
        }

        pendingDeleteId = taskId;

        $("#delete-task-title").text(task.title);

        deleteModal.showModal();
    }

    $("#cancel-delete").on("click", function () {

        deleteModal.close();
    });

    deleteModal.addEventListener("close", function () {

        pendingDeleteId = null;
    });

    $("#confirm-delete").on("click", function () {

        if (pendingDeleteId === null) {
            return;
        }

        const taskId = pendingDeleteId;

        const updatedTasks = tasks.filter(function (item) {

            return item.id !== taskId;
        });

        if (updateTasks(updatedTasks)) {

            deleteModal.close();

            if (detailsModal.open) {

                closeDetailsModal();
            }

            $(".summary-card.active").trigger("focus");

            notifyTask("deleted");
        }
    });

    // MOVIMENTAÇÃO DE TAREFAS

    function moveTask(taskId, newStatus) {

        if (!statuses.includes(newStatus)) {
            return false;
        }

        const task = tasks.find(function (item) {
            return item.id === taskId;
        });

        if (!task || task.status === newStatus) {
            return false;
        }

        const updatedTasks = tasks.map(function (item) {

            if (item.id === taskId) {

                return {
                    ...item,
                    status: newStatus
                };
            }

            return item;
        });

        const action = newStatus === "completed"
            ? "completed"
            : "moved";

        const notificationAction = getCompletionNotification(
            action,
            updatedTasks
        );

        const moved = updateTasks(updatedTasks);

        if (moved) {

            notifyTask(notificationAction);
        }

        return moved;
    }


    // MENU DE MOVIMENTAÇÃO

    function createMoveMenu(task) {

        const menu = $("<div>")
            .addClass("task-move-menu")
            .attr("id", "move-menu-" + task.id)
            .prop("hidden", true);

        const menuTitle = $("<p>")
            .addClass("move-menu-title")
            .text("Mover tarefa para:");

        menu.append(menuTitle);

        statuses.forEach(function (status) {

            const isCurrentStatus = task.status === status;

            const option = $("<button>")
                .attr("type", "button")
                .attr("data-status", status)
                .addClass("move-option")
                .addClass("move-option-" + status)
                .text(statusLabels[status]);

            if (isCurrentStatus) {

                option
                    .addClass("current-status")
                    .prop("disabled", true)
                    .text(statusLabels[status] + " ✓");
            }

            menu.append(option);
        });

        return menu;
    }

    function closeMoveMenus() {

        $(".task-move-menu").prop("hidden", true);

        $(".move-task").attr("aria-expanded", "false");
    }

        // ÍCONES DAS AÇÕES

    const actionIcons = {

        edit: `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m16 3 5 5L8 21H3v-5L16 3Z"/>
                <path d="m13 6 5 5"/>
            </svg>
        `,

        delete: `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 6h18M9 6V3h6v3"/>
                <path d="M5 6l1 15h12l1-15"/>
                <path d="M10 10v7M14 10v7"/>
            </svg>
        `,

        move: `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 7h18l-4-4M21 7l-4 4"/>
                <path d="M21 17H3l4-4M3 17l4 4"/>
            </svg>
        `
    };


    // CRIAÇÃO DOS CARTÕES

    function createTaskCard(task) {

        const card = $("<article>")
            .addClass("task-card")
            .attr("data-id", task.id);

        const priority = $("<span>")
            .addClass("task-priority")
            .addClass("priority-" + task.priority)
            .text(priorities[task.priority]);

        const title = $("<h3>")
            .addClass("task-title");

        const titleButton = $("<button>")
            .attr("type", "button")
            .attr("aria-label", "Ver detalhes de " + task.title)
            .addClass("task-title-button")
            .text(task.title);

        title.append(titleButton);

        const description = $("<p>")
            .addClass("task-description")
            .text(task.description);

        const actions = $("<div>")
            .addClass("task-actions");

        const editButton = $("<button>")
            .attr("type", "button")
            .addClass("task-action edit-task")
            .text("Editar");

        const deleteButton = $("<button>")
            .attr("type", "button")
            .addClass("task-action delete-task")
            .text("Excluir");

        const moveButton = $("<button>")
            .attr("type", "button")
            .attr("aria-expanded", "false")
            .attr("aria-controls", "move-menu-" + task.id)
            .addClass("task-action move-task")
            .text("↔ Mover");

        const moveMenu = createMoveMenu(task);

                editButton.prepend(actionIcons.edit);

        deleteButton.prepend(actionIcons.delete);

        moveButton
            .text("Mover")
            .prepend(actionIcons.move);

        actions.append(
            editButton,
            deleteButton,
            moveButton
        );

        card.append(
            priority,
            title,
            description,
            actions,
            moveMenu
        );

        return card;
    }


    // EVENTOS DOS CARTÕES

    $(".kanban-board").on("click", ".edit-task", function () {

        const taskId = $(this)
            .closest(".task-card")
            .attr("data-id");

        closeMoveMenus();

        openEditModal(taskId);
    });

    $(".kanban-board").on("click", ".delete-task", function () {

        const taskId = $(this)
            .closest(".task-card")
            .attr("data-id");

        closeMoveMenus();

        deleteTask(taskId);
    });

    $(".kanban-board").on("click", ".move-task", function () {

        const button = $(this);

        const menu = button
            .closest(".task-card")
            .find(".task-move-menu");

        const isOpen = !menu.prop("hidden");

        closeMoveMenus();

        if (!isOpen) {

            menu.prop("hidden", false);

            button.attr("aria-expanded", "true");
        }
    });

    $(".kanban-board").on("click", ".move-option", function () {

        const taskId = $(this)
            .closest(".task-card")
            .attr("data-id");

        const newStatus = $(this).attr("data-status");

        if (moveTask(taskId, newStatus)) {

            const moveButton = $(".task-card")
                .filter(function () {
                    return $(this).attr("data-id") === taskId;
                })
                .find(".move-task");

            if (moveButton.length > 0) {

                moveButton.trigger("focus");

            } else {

                $(".summary-card.active").trigger("focus");
            }
        }
    });


    // CLIQUE PARA VISUALIZAR DETALHES

    $(".kanban-board").on("click", ".task-card", function (event) {

        const clickedOnActions = $(event.target)
            .closest(".task-actions, .task-move-menu")
            .length > 0;

        if (clickedOnActions) {
            return;
        }

        const taskId = $(this).attr("data-id");

        openDetailsModal(taskId);
    });


    // FECHAMENTO DO MENU

    $(document).on("click", function (event) {

        const clickedInsideMenu = $(event.target)
            .closest(".task-move-menu, .move-task")
            .length > 0;

        if (!clickedInsideMenu) {

            closeMoveMenus();
        }
    });

    $(document).on("keydown", function (event) {

        if (event.key === "Escape") {

            const openButton = $(
                '.move-task[aria-expanded="true"]'
            );

            if (openButton.length > 0) {

                closeMoveMenus();

                openButton.trigger("focus");
            }
        }
    });


    // NORMALIZAÇÃO DO TEXTO

    function normalizeText(text) {

        return String(text ?? "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .trim();
    }


    // PESQUISA E FILTROS

    function getFilteredTasks() {

        const searchTerm = normalizeText(
            $("#search-input").val()
        );

        const selectedPriority = $("#priority-filter").val();

        return tasks.filter(function (task) {

            const matchesStatus =
                activeStatusFilter === "all" ||
                task.status === activeStatusFilter;

            const matchesPriority =
                selectedPriority === "all" ||
                task.priority === selectedPriority;

            const matchesSearch =
                normalizeText(task.title).includes(searchTerm) ||
                normalizeText(task.description).includes(searchTerm);

            return matchesStatus &&
                   matchesPriority &&
                   matchesSearch;
        });
    }


    // EVENTOS DA PESQUISA

    $("#search-input").on("input", function () {

        renderTasks();
    });

    $("#search-form").on("submit", function (event) {

        event.preventDefault();

        renderTasks();
    });

    $("#clear-search").on("click", function () {

        $("#search-input").val("");

        renderTasks();

        $("#search-input").trigger("focus");
    });

    $("#priority-filter").on("change", function () {

        renderTasks();
    });


    // INDICADORES INTERATIVOS

    $(".summary-card").on("click", function () {

        activeStatusFilter = $(this).attr("data-filter");

        $(".summary-card")
            .removeClass("active")
            .attr("aria-pressed", "false");

        $(this)
            .addClass("active")
            .attr("aria-pressed", "true");

        renderTasks();
    });

    // VISIBILIDADE DAS COLUNAS

    function updateColumnVisibility() {

        const showAll = activeStatusFilter === "all";

        $(".kanban-board").toggleClass(
            "single-column",
            !showAll
        );

        $(".kanban-column").each(function () {

            const columnStatus = $(this).attr("data-status");

            const shouldHide =
                !showAll &&
                columnStatus !== activeStatusFilter;

            $(this).prop("hidden", shouldHide);
        });
    }


    // RESULTADOS DA PESQUISA

    function updateFilterResults(filteredTasks) {

        const total = tasks.length;

        const visible = filteredTasks.length;

        $("#filter-results").text(
            "A mostrar " + visible + " de " + total + " tarefas."
        );
    }


    // RENDERIZAÇÃO DAS TAREFAS

    function renderTasks() {

        const priorityOrder = {
            high: 1,
            medium: 2,
            low: 3
        };

        const filteredTasks = getFilteredTasks().sort(
            function (a, b) {
                return priorityOrder[a.priority] -
                    priorityOrder[b.priority];
            }
        );

        const hasSearch =
            normalizeText($("#search-input").val()) !== "";

        const hasPriorityFilter =
            $("#priority-filter").val() !== "all";

        $(".task-list").empty();

        filteredTasks.forEach(function (task) {

            const card = createTaskCard(task);

            $("#" + task.status + "-list").append(card);

        });

        statuses.forEach(function (status) {

            const list = $("#" + status + "-list");

            if (list.children().length === 0) {

                const message =
                    hasSearch || hasPriorityFilter
                        ? "Nenhuma tarefa encontrada"
                        : "Nenhuma tarefa";

                const emptyMessage = $("<p>")
                    .addClass("empty-state")
                    .text(message);

                list.append(emptyMessage);
            }

        });

        updateColumnVisibility();

        updateFilterResults(filteredTasks);
    }


    // INDICADORES DO DASHBOARD

    function updateSummary() {

        const total = tasks.length;

        const todo = tasks.filter(function (task) {
            return task.status === "todo";
        }).length;

        const progress = tasks.filter(function (task) {
            return task.status === "progress";
        }).length;

        const completed = tasks.filter(function (task) {
            return task.status === "completed";
        }).length;

        $("#total-count").text(total);
        $("#todo-count").text(todo);
        $("#progress-count").text(progress);
        $("#completed-count").text(completed);
    }

    // INICIALIZAÇÃO DA INTERFACE

    $("#details-edit").prepend(actionIcons.edit);

    $("#details-delete").prepend(actionIcons.delete);

    $("#confirm-delete").prepend(actionIcons.delete);

    renderTasks();
    updateSummary();

    setupTaskDrag(
        $(".kanban-board")[0],
        moveTask
    );

});


