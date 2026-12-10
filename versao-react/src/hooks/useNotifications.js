import { useState, useRef, useCallback } from "react";
import taskMessages from "../data/messages.js";

const STORAGE_KEY = "taskflow-pro-react-notification-mode";

const MODES = ["professional", "fun", "silent"];

const TYPES = {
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

function loadPreferences() {
    try {
        const savedMode = localStorage.getItem(STORAGE_KEY);

        return {
            mode: MODES.includes(savedMode)
                ? savedMode
                : "professional",
            error: null
        };

    } catch (error) {
        console.error(error);

        return {
            mode: "professional",
            error: "Não foi possível recuperar suas preferências."
        };
    }
}

export default function useNotifications() {

    const [preferences, setPreferences] = useState(loadPreferences);

    const [notifications, setNotifications] = useState(() =>
        preferences.error
            ? [{
                id: 0,
                action: "error",
                message: preferences.error,
                ...TYPES.error
            }]
            : []
    );

    const lastMessages = useRef({});
    const nextId = useRef(1);

    const mode = preferences.mode;

    // ADICIONAR NOTIFICAÇÃO

    function addNotification(action, message) {

        const notification = {
            id: nextId.current++,
            action,
            message,
            ...TYPES[action]
        };

        setNotifications(previous => [
            ...previous,
            notification
        ]);
    }

    // MENSAGENS ALEATÓRIAS

    function notifyTask(action) {

        if (mode === "silent") return;

        const messages = taskMessages[mode]?.[action];

        if (!messages?.length) return;

        const key = `${mode}-${action}`;

        const available = messages.filter(
            message => message !== lastMessages.current[key]
        );

        const options = available.length
            ? available
            : messages;

        const index = Math.floor(
            Math.random() * options.length
        );

        const message = options[index];

        lastMessages.current[key] = message;

        addNotification(action, message);
    }

    // NOTIFICAÇÕES DE ERRO

    function notifyError(message) {
        addNotification("error", message);
    }

    // REMOVER NOTIFICAÇÃO

    const dismiss = useCallback((id) => {

        setNotifications(previous =>
            previous.filter(item => item.id !== id)
        );

    }, []);

    // ALTERAR PREFERÊNCIAS

    function changeMode(newMode) {

        if (!MODES.includes(newMode)) return;

        try {
            localStorage.setItem(STORAGE_KEY, newMode);

            setPreferences({
                mode: newMode,
                error: null
            });

            if (newMode === "silent") {
                setNotifications(previous =>
                    previous.filter(
                        item => item.action === "error"
                    )
                );
            }

        } catch (error) {
            console.error(error);

            notifyError(
                "Não foi possível guardar suas preferências."
            );
        }
    }

    return {
        mode,
        notifications,
        notifyTask,
        notifyError,
        dismiss,
        changeMode
    };
}