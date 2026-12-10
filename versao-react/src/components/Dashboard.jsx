import SummaryCard from "./SummaryCard.jsx";

function Dashboard({ tasks }) {

    const total = tasks.length;

    const todo = tasks.filter(task => task.status === "todo").length;

    const progress = tasks.filter(task => task.status === "progress").length;

    const completed = tasks.filter(task => task.status === "completed").length;

    return (
        <section className="task-summary">

            <SummaryCard
                label="Total de tarefas"
                count={total}
                status="total"
                active={true}
            />

            <SummaryCard
                label="Por Fazer"
                count={todo}
                status="todo"
            />

            <SummaryCard
                label="Em Progresso"
                count={progress}
                status="progress"
            />

            <SummaryCard
                label="Concluídas"
                count={completed}
                status="completed"
            />

        </section>
    );
}

export default Dashboard;