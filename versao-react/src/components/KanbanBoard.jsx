import KanbanColumn from "./KanbanColumn.jsx";

function KanbanBoard({ tasks, onEdit, onDelete, onMove, onDetails }) {

    const columns = [
        { title: "Por Fazer", status: "todo" },
        { title: "Em Progresso", status: "progress" },
        { title: "Concluídas", status: "completed" }
    ];

    return (
        <section className="kanban-board">

            {columns.map(column => (
                <KanbanColumn
                    key={column.status}
                    title={column.title}
                    status={column.status}
                    tasks={tasks.filter(
                        task => task.status === column.status
                    )}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onMove={onMove}
                    onDetails={onDetails}
                />
            ))}

        </section>
    );
}

export default KanbanBoard;