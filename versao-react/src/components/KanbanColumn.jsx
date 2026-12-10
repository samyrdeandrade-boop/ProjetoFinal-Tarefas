import TaskCard from "./TaskCard.jsx";

function KanbanColumn({ title, status, tasks }) {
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
                    <p className="empty-state">Nenhuma tarefa</p>
                ) : (
                    tasks.map((task) => (
                        <TaskCard
                            key={task.id}
                            task={task}
                        />
                    ))
                )}

            </div>
        </section>
    );
}

export default KanbanColumn;