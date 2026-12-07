
// CONFIGURAÇÕES

const NOTIFICATION_KEY = "taskflow-pro-jquery-notification-mode";

const NOTIFICATION_DURATION = 4000;

const notificationModes = [
    "professional",
    "fun",
    "silent"
];

let notificationMode = "professional";

const lastMessages = {};


// IDENTIDADE DAS NOTIFICAÇÕES

const notificationTypes = {

    created: {
        title: "Tarefa criada!",
        icon: "+",
        color: "success"
    },

    edited: {
        title: "Tarefa atualizada!",
        icon: "✎",
        color: "info"
    },

    deleted: {
        title: "Tarefa excluída!",
        icon: "−",
        color: "info"
    },

    moved: {
        title: "Tarefa movimentada!",
        icon: "↔",
        color: "warning"
    },

    completed: {
        title: "Tarefa concluída!",
        icon: "✓",
        color: "success"
    },

    allCompleted: {
        title: "Todas as tarefas concluídas!",
        icon: "🏆",
        color: "achievement"
    },

    error: {
        title: "Atenção!",
        icon: "!",
        color: "error"
    }
};


// SELEÇÃO ALEATÓRIA DAS MENSAGENS

function getRandomMessage(action) {

    const messages = taskMessages[notificationMode]?.[action];

    if (!messages?.length) {
        return "";
    }

    const key = notificationMode + "-" + action;

    const availableMessages = messages.filter(
        function (message) {

            return message !== lastMessages[key];
        }
    );

    const options = availableMessages.length
        ? availableMessages
        : messages;

    const index = Math.floor(
        Math.random() * options.length
    );

    const message = options[index];

    lastMessages[key] = message;

    return message;
}


// CRIAÇÃO DAS NOTIFICAÇÕES

function showToast(action, message) {

    const config = notificationTypes[action];

    if (!config) {
        return;
    }

    const isError = action === "error";

        let container = document.getElementById(
            isError ? "toast-errors" : "toast-messages"
        );

        if (isError) {

            const openModals = document.querySelectorAll(
                "dialog[open]"
            );

            const activeModal =
                openModals[openModals.length - 1];

            if (activeModal) {

                let errorArea = activeModal.querySelector(
                    ".modal-errors"
                );

                if (!errorArea) {

                    errorArea = document.createElement("div");

                    errorArea.className = "modal-errors";

                    errorArea.setAttribute("role", "alert");

                    activeModal.appendChild(errorArea);
                }

                container = errorArea;
            }
        }

    const toast = document.createElement("div");

    toast.className = "toast toast-" + config.color;

    const icon = document.createElement("span");

    icon.className = "toast-icon";
    icon.textContent = config.icon;
    icon.setAttribute("aria-hidden", "true");

    const content = document.createElement("div");

    content.className = "toast-content";

    const title = document.createElement("strong");

    title.textContent = config.title;

    const description = document.createElement("p");

    description.textContent = message;

    const closeButton = document.createElement("button");

    closeButton.type = "button";
    closeButton.className = "toast-close";
    closeButton.textContent = "×";

    closeButton.setAttribute(
        "aria-label",
        "Fechar notificação"
    );

    let timer = null;
    let closing = false;

    function closeToast() {

        if (closing) {
            return;
        }

        closing = true;

        clearTimeout(timer);

        toast.classList.add("toast-closing");

        setTimeout(function () {

            toast.remove();

        }, 200);
    }

    closeButton.addEventListener("click", closeToast);

    content.append(title, description);

    toast.append(icon, content, closeButton);

    if (!isError) {

        const progress = document.createElement("div");

        progress.className = "toast-progress";

        progress.style.animationDuration =
            NOTIFICATION_DURATION + "ms";

        toast.append(progress);

        timer = setTimeout(
            closeToast,
            NOTIFICATION_DURATION
        );
    }

    container.appendChild(toast);
}


// NOTIFICAÇÕES MOTIVACIONAIS

function notifyTask(action) {

    if (notificationMode === "silent") {
        return;
    }

    if (!taskMessages[notificationMode]?.[action]) {
        return;
    }

    const message = getRandomMessage(action);

    showToast(action, message);
}


// NOTIFICAÇÕES DE ERRO

function notifyError(message) {

    showToast("error", message);
}


// PREFERÊNCIAS

const preferencesModal = document.getElementById(
    "preferences-modal"
);

const modeInputs = document.querySelectorAll(
    'input[name="notification-mode"]'
);

function updateNotificationPreferences() {

    modeInputs.forEach(function (input) {

        input.checked = input.value === notificationMode;
    });

    document.getElementById("preferences-note").hidden =
        notificationMode !== "silent";
}


// RECUPERAR PREFERÊNCIAS

function loadNotificationMode() {

    try {

        const savedMode = localStorage.getItem(
            NOTIFICATION_KEY
        );

        if (notificationModes.includes(savedMode)) {

            notificationMode = savedMode;
        }

    } catch (error) {

        console.error(error);

        notifyError(
            "Não foi possível recuperar suas preferências."
        );
    }

    updateNotificationPreferences();
}


// GUARDAR PREFERÊNCIAS

function saveNotificationMode(mode) {

    if (!notificationModes.includes(mode)) {
        return;
    }

    try {

        localStorage.setItem(
            NOTIFICATION_KEY,
            mode
        );

        notificationMode = mode;

        if (mode === "silent") {

            document.getElementById(
                "toast-messages"
            ).replaceChildren();
        }

    } catch (error) {

        console.error(error);

        notifyError(
            "Não foi possível guardar suas preferências."
        );
    }

    updateNotificationPreferences();
}


// EVENTOS DAS PREFERÊNCIAS

modeInputs.forEach(function (input) {

    input.addEventListener("change", function () {

        saveNotificationMode(this.value);
    });
});

document.getElementById("open-preferences")
    .addEventListener("click", function () {

        updateNotificationPreferences();

        preferencesModal.showModal();
    });

document.getElementById("close-preferences")
    .addEventListener("click", function () {

        preferencesModal.close();
    });

document.getElementById("preferences-back")
    .addEventListener("click", function () {

        preferencesModal.close();
    });


// INICIALIZAÇÃO

loadNotificationMode();
