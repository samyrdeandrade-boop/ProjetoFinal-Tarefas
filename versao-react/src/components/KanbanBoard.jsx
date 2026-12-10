import KanbanColumn from "./KanbanColumn.jsx";

function KanbanBoard({
    tasks,
    statusFilter,
    hasFilters,
    onEdit,
    onDelete,
    onMove,
    onDetails
}) {

    const columns = [
        { title: "Por Fazer", status: "todo" },
        { title: "Em Progresso", status: "progress" },
        { title: "Concluídas", status: "completed" }
    ];

    const visibleColumns = columns.filter(column =>
        statusFilter === "all" ||
        column.status === statusFilter
    );

    return (
        <section
            className={`kanban-board ${
                statusFilter !== "all" ? "single-column" : ""
            }`}
        >

            {visibleColumns.map(column => (
                <KanbanColumn
                    key={column.status}
                    title={column.title}
                    status={column.status}
                    tasks={tasks.filter(
                        task => task.status === column.status
                    )}
                    hasFilters={hasFilters}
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