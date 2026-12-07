$(function () {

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

});