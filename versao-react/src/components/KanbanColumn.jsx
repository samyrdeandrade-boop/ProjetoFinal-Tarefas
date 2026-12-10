import TaskCard from "./TaskCard.jsx";

function KanbanColumn({
    title,
    status,
    tasks,
    hasFilters,
    onEdit,
    onDelete,
    onMove,
    onDetails
}) {
    return (
        <section
            className="kanban-column"
            data-status={status}
        >

            <h2 className={`column-title ${status}-title`}>
                {title}
            </h2>

            <div className="task-list" id={`${status}-list`}>

                {tasks.length === 0 ? (

                    <p className="empty-state">
                        {hasFilters
                            ? "Nenhuma tarefa encontrada"
                            : "Nenhuma tarefa"}
                    </p>

                ) : (

                    tasks.map(task => (
                        <TaskCard
                            key={task.id}
                            task={task}
                            onEdit={onEdit}
                            onDelete={onDelete}
                            onMove={onMove}
                            onDetails={onDetails}
                        />
                    ))

                )}

            </div>

        </section>
    );
}

export default KanbanColumn;