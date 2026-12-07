$(function () {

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
        $("#modal-title").text("Nova tarefa");

        taskModal.showModal();
    }

    function closeTaskModal() {
        taskModal.close();
    }

    $("#new-task").on("click", openTaskModal);

    $("#close-modal, #cancel-task").on("click", closeTaskModal);

    $("#task-form").on("submit", function (event) {
        event.preventDefault();
    });

});