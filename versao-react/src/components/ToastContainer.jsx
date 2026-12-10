import Toast from "./Toast.jsx";

function ToastContainer({
    notifications,
    onDismiss,
    showErrors = true,
    inline = false
}) {

    const errors = notifications.filter(
        item => item.action === "error"
    );

    const messages = notifications.filter(
        item => item.action !== "error"
    );

    if (inline) {
        return (
            <div className="modal-errors" aria-live="assertive">
                {errors.map(item => (
                    <Toast
                        key={item.id}
                        notification={item}
                        onDismiss={onDismiss}
                    />
                ))}
            </div>
        );
    }

    return (
        <div className="toast-container">

            {showErrors && (
                <div id="toast-errors" aria-live="assertive">

                    {errors.map(item => (
                        <Toast
                            key={item.id}
                            notification={item}
                            onDismiss={onDismiss}
                        />
                    ))}

                </div>
            )}

            <div id="toast-messages" aria-live="polite">

                {messages.map(item => (
                    <Toast
                        key={item.id}
                        notification={item}
                        onDismiss={onDismiss}
                    />
                ))}

            </div>

        </div>
    );
}

export default ToastContainer;