import Modal from "./Modal.jsx";

function DeleteConfirm({ task, onConfirm, onClose }) {
    return (
        <Modal
            onClose={onClose}
            className="delete-modal"
            titleId="delete-modal-title"
        >

            <div className="modal-header">
                <h2 id="delete-modal-title">
                    Excluir tarefa?
                </h2>
            </div>

            <div className="delete-content">

                <p>Deseja realmente excluir a tarefa abaixo?</p>

                <strong id="delete-task-title">
                    {task.title}
                </strong>

                <p id="delete-warning">
                    Esta ação não poderá ser desfeita.
                </p>

            </div>

            <div className="modal-actions">

                <button
                    type="button"
                    className="btn-secondary"
                    onClick={onClose}
                    autoFocus
                >
                    Cancelar
                </button>

                <button
                    type="button"
                    className="btn-danger"
                    onClick={() => onConfirm(task.id)}
                >
                    Excluir tarefa
                </button>

            </div>

        </Modal>
    );
}

export default DeleteConfirm;