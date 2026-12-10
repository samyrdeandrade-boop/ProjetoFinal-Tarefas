import { useEffect, useRef } from "react";

function Modal({ children, onClose, className = "", titleId }) {
    const modalRef = useRef(null);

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
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
        >
            {children}
        </dialog>
    );
}

export default Modal;