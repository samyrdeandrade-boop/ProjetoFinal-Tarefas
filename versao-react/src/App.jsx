import { useState, useEffect } from "react";
import "./App.css";

import Header from "./components/Header.jsx";
import Dashboard from "./components/Dashboard.jsx";
import Toolbar from "./components/Toolbar.jsx";
import KanbanBoard from "./components/KanbanBoard.jsx";
import TaskForm from "./components/TaskForm.jsx";

const STORAGE_KEY = "taskflow-pro-react-tasks";

function loadTasks() {
    try {
        const savedTasks = localStorage.getItem(STORAGE_KEY);

        if (savedTasks === null) {
            return [];
        }

        const parsedTasks = JSON.parse(savedTasks);

        if (!Array.isArray(parsedTasks)) {
            throw new Error("Formato de dados inválido.");
        }

        return parsedTasks;

    } catch (error) {
        console.error("Erro ao recuperar tarefas:", error);

        return null;
    }
}

function App() {

    const [tasks, setTasks] = useState(loadTasks);

    const [isFormOpen, setIsFormOpen] = useState(false);

    // PERSISTÊNCIA DOS DADOS

    useEffect(() => {
        if (tasks === null) {
            return;
        }

        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(tasks)
            );

        } catch (error) {
            console.error("Erro ao guardar tarefas:", error);

            alert("Não foi possível guardar as tarefas no navegador.");
        }

    }, [tasks]);

    // CONTROLE DO FORMULÁRIO

    function openTaskForm() {
        if (tasks === null) {
            return;
        }

        setIsFormOpen(true);
    }

    function closeTaskForm() {
        setIsFormOpen(false);
    }

    // CRIAÇÃO DE TAREFAS

    function createTask(task) {
        setTasks(previousTasks => [
            ...previousTasks,
            task
        ]);

        closeTaskForm();
    }

    // INTERFACE

    return (
        <>
            <Header />

            <main className="dashboard">

                {tasks === null && (
                    <p role="alert">
                        Não foi possível recuperar as tarefas guardadas.
                        A criação está temporariamente indisponível.
                    </p>
                )}

                <Dashboard tasks={tasks ?? []} />

                <Toolbar onNewTask={openTaskForm} />

                <KanbanBoard tasks={tasks ?? []} />

            </main>

            {isFormOpen && (
                <TaskForm
                    onSave={createTask}
                    onClose={closeTaskForm}
                />
            )}
        </>
    );
}

export default App;