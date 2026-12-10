import KanbanColumn from "./KanbanColumn.jsx";

function KanbanBoard({ tasks }) {
    return (
        <section className="kanban-board">

            <KanbanColumn
                title="Por Fazer"
                status="todo"
                tasks={tasks.filter(task => task.status === "todo")}
            />

            <KanbanColumn
                title="Em Progresso"
                status="progress"
                tasks={tasks.filter(task => task.status === "progress")}
            />

            <KanbanColumn
                title="Concluídas"
                status="completed"
                tasks={tasks.filter(task => task.status === "completed")}
            />

        </section>
    );
}

export default KanbanBoard;