import SummaryCard from "./SummaryCard.jsx";

function Dashboard({ tasks, statusFilter, onStatusChange }) {

    const indicators = [
        {
            label: "Total de tarefas",
            status: "total",
            filter: "all",
            count: tasks.length
        },
        {
            label: "Por Fazer",
            status: "todo",
            filter: "todo",
            count: tasks.filter(task => task.status === "todo").length
        },
        {
            label: "Em Progresso",
            status: "progress",
            filter: "progress",
            count: tasks.filter(task => task.status === "progress").length
        },
        {
            label: "Concluídas",
            status: "completed",
            filter: "completed",
            count: tasks.filter(task => task.status === "completed").length
        }
    ];

    return (
        <section className="task-summary">

            {indicators.map(indicator => (
                <SummaryCard
                    key={indicator.status}
                    label={indicator.label}
                    count={indicator.count}
                    status={indicator.status}
                    active={statusFilter === indicator.filter}
                    onClick={() => onStatusChange(indicator.filter)}
                />
            ))}

        </section>
    );
}

export default Dashboard;