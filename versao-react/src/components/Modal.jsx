import { useEffect, useRef, useContext } from "react";

import NotificationContext from "../data/NotificationContext.js";
import ToastContainer from "./ToastContainer.jsx";

function Modal({ children, onClose, className = "", titleId }) {

    const modalRef = useRef(null);

    const notificationContext = useContext(NotificationContext);

    useEffect(() => {

        const modal = modalRef.current;

        modal.showModal();

        return () => modal.close();

    }, []);

    return (
        <dialog
            ref={modalRef}
            className={`task-modal ${className}`}
            aria-labelledby={titleId}
            onCancel={event => {
                event.preventDefault();
                onClose();
            }}
        >

            {children}

            {notificationContext && (
                <ToastContainer
                    notifications={notificationContext.notifications}
                    onDismiss={notificationContext.dismiss}
                    inline
                />
            )}

        </dialog>
    );
}

export default Modal;