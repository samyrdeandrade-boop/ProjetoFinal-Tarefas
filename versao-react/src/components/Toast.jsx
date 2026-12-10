import { useState, useEffect } from "react";

function Toast({ notification, onDismiss }) {

    const [isClosing, setIsClosing] = useState(false);

    const {
        id,
        action,
        title,
        message,
        icon,
        color
    } = notification;

    const isError = action === "error";

    // FECHAMENTO AUTOMÁTICO

    useEffect(() => {

        if (isError || isClosing) return;

        const timer = setTimeout(() => {
            setIsClosing(true);
        }, 4000);

        return () => clearTimeout(timer);

    }, [isError, isClosing]);

    // ANIMAÇÃO DE SAÍDA

    useEffect(() => {

        if (!isClosing) return;

        const timer = setTimeout(() => {
            onDismiss(id);
        }, 200);

        return () => clearTimeout(timer);

    }, [isClosing, id, onDismiss]);

    return (
        <div
            className={`toast toast-${color}
                ${isClosing ? "toast-closing" : ""}`}
        >

            <span className="toast-icon" aria-hidden="true">
                {icon}
            </span>

            <div className="toast-content">
                <strong>{title}</strong>
                <p>{message}</p>
            </div>

            <button
                type="button"
                className="toast-close"
                aria-label="Fechar notificação"
                onClick={() => setIsClosing(true)}
            >
                ×
            </button>

            {!isError && (
                <div
                    className="toast-progress"
                    aria-hidden="true"
                />
            )}

        </div>
    );
}

export default Toast;