import Modal from "./Modal.jsx";
import ActionIcon from "./ActionIcon.jsx";

function TaskDetails({ task, onClose, onEdit, onDelete }) {
    const priorities = {
        high: "Alta",
        medium: "Média",
        low: "Baixa",
    };

    const statuses = {
        todo: "Por Fazer",
        progress: "Em Progresso",
        completed: "Concluída",
    };

    return (
        <Modal onClose={onClose} titleId="details-modal-title">
            <div className="modal-header">
                <h2 id="details-modal-title">Detalhes da tarefa</h2>

                <button
                    type="button"
                    className="modal-close"
                    aria-label="Fechar detalhes"
                    onClick={onClose}
                >
                    ×
                </button>
            </div>

            <div className="details-content">
                <h3 className="details-title">{task.title}</h3>

                <div className="details-labels">
                    <span className={`task-priority priority-${task.priority}`}>
                        Prioridade {priorities[task.priority]}
                    </span>

                    <span
                        className={`details-status details-status-${task.status}`}
                    >
                        {statuses[task.status]}
                    </span>
                </div>

                <div className="details-description-group">
                    <h4>Descrição</h4>

                    <p id="details-description">
                        {task.description || "Nenhuma descrição informada."}
                    </p>
                </div>
            </div>

            <div className="modal-actions details-actions">
                <button
                    type="button"
                    className="task-action delete-task"
                    onClick={() => onDelete(task)}
                >
                    <ActionIcon type="delete" />
                    <span>Excluir</span>
                </button>

                <button
                    type="button"
                    className="task-action edit-task"
                    onClick={() => onEdit(task)}
                >
                    <ActionIcon type="edit" />
                    <span>Editar</span>
                </button>

                <button
                    type="button"
                    className="btn-primary"
                    onClick={onClose}
                    autoFocus
                >
                    Fechar
                </button>
            </div>
        </Modal>
    );
}

export default TaskDetails;
