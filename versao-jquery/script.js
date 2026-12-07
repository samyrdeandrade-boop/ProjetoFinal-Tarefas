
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
                "Não foi possível guardar a tarefa. Tente novamente."
            );

            return false;
        }
    }

    let tasks = loadTasks();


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


    // MODAL DE TAREFAS

    const taskModal = $("#task-modal")[0];

    function openTaskModal() {

        $("#task-form")[0].reset();
        $("#task-title")[0].setCustomValidity("");
        $("#modal-title").text("Nova tarefa");

        taskModal.showModal();
    }

    function closeTaskModal() {
        taskModal.close();
    }

    $("#new-task").on("click", openTaskModal);

    $("#close-modal, #cancel-task").on("click", closeTaskModal);


    // CRIAÇÃO DE TAREFAS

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
            id: crypto.randomUUID(),
            title: title,
            description: description,
            priority: priority,
            status: status
        };

        const updatedTasks = [...tasks, task];

        if (!saveTasks(updatedTasks)) {
            return;
        }

        tasks = updatedTasks;

        renderTasks();
        updateSummary();
        closeTaskModal();
    });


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

        card.append(priority, title, description);

        return card;
    }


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
