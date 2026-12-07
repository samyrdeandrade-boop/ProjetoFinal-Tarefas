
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

            alert(
                "Não foi possível recuperar as tarefas guardadas."
            );

            return [];
        }
    }

    function saveTasks(taskList) {

        if (!storageAvailable) {
            alert("O armazenamento não está disponível.");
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

            alert(
                "Não foi possível guardar as alterações. Tente novamente."
            );

            return false;
        }
    }

    let tasks = loadTasks();

    let editingTaskId = null;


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


    // MODAL DE TAREFAS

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

        if (updateTasks(updatedTasks)) {

            closeTaskModal();
        }
    });


    // EXCLUSÃO DE TAREFAS

    function deleteTask(taskId) {

        const task = tasks.find(function (item) {
            return item.id === taskId;
        });

        if (!task) {
            return;
        }

        const confirmed = confirm(
            'Deseja excluir a tarefa "' + task.title + '"?'
        );

        if (!confirmed) {
            return;
        }

        const updatedTasks = tasks.filter(function (item) {

            return item.id !== taskId;
        });

        updateTasks(updatedTasks);
    }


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
            .addClass("task-title")
            .text(task.title);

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

        actions.append(editButton, deleteButton);

        card.append(priority, title, description, actions);

        return card;
    }


    // EVENTOS DOS CARTÕES

    $(".kanban-board").on("click", ".edit-task", function () {

        const taskId = $(this)
            .closest(".task-card")
            .attr("data-id");

        openEditModal(taskId);
    });

    $(".kanban-board").on("click", ".delete-task", function () {

        const taskId = $(this)
            .closest(".task-card")
            .attr("data-id");

        deleteTask(taskId);
    });


    // RENDERIZAÇÃO DAS TAREFAS

    function renderTasks() {

        $(".task-list").empty();

        tasks.forEach(function (task) {

            const card = createTaskCard(task);

            $("#" + task.status + "-list").append(card);

        });

        statuses.forEach(function (status) {

            const list = $("#" + status + "-list");

            if (list.children().length === 0) {

                const emptyMessage = $("<p>")
                    .addClass("empty-state")
                    .text("Nenhuma tarefa");

                list.append(emptyMessage);
            }

        });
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

    renderTasks();
    updateSummary();

});
