function TaskCard({ task }) {
    const priorities = {
        high: "Alta",
        medium: "Média",
        low: "Baixa"
    };

    return (
        <article className="task-card" data-id={task.id}>

            <span className={`task-priority priority-${task.priority}`}>
                {priorities[task.priority]}
            </span>

            <h3 className="task-title">
                <button type="button" className="task-title-button">
                    {task.title}
                </button>
            </h3>

            <p className="task-description">
                {task.description}
            </p>

            <div className="task-actions">

                <button type="button" className="task-action edit-task">
                    Editar
                </button>

                <button type="button" className="task-action delete-task">
                    Excluir
                </button>

                <button type="button" className="task-action move-task">
                    ↔ Mover
                </button>

            </div>

        </article>
    );
}

export default TaskCard;