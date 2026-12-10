import { useState, useEffect } from "react";
import "./App.css";

import Header from "./components/Header.jsx";
import Dashboard from "./components/Dashboard.jsx";
import Toolbar from "./components/Toolbar.jsx";
import KanbanBoard from "./components/KanbanBoard.jsx";
import TaskForm from "./components/TaskForm.jsx";
import TaskDetails from "./components/TaskDetails.jsx";
import DeleteConfirm from "./components/DeleteConfirm.jsx";

const STORAGE_KEY = "taskflow-pro-react-tasks";

// RECUPERAR TAREFAS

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

    // ESTADOS

    const [tasks, setTasks] = useState(loadTasks);

    const [modal, setModal] = useState(null);

    const selectedTask = tasks?.find(
        task => task.id === modal?.taskId
    );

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

    // CONTROLE DOS MODAIS

    function openTaskForm() {
        if (tasks === null) {
            return;
        }

        setModal({
            type: "form",
            taskId: null
        });
    }

    function openEditForm(task) {
        setModal({
            type: "form",
            taskId: task.id
        });
    }

    function openTaskDetails(task) {
        setModal({
            type: "details",
            taskId: task.id
        });
    }

    function openDeleteConfirm(task) {
        setModal({
            type: "delete",
            taskId: task.id,
            returnToDetails: modal?.type === "details"
        });
    }

    function closeModal() {
        setModal(null);
    }

    function cancelDelete() {
        if (modal?.returnToDetails && selectedTask) {
            openTaskDetails(selectedTask);
        } else {
            closeModal();
        }
    }

    // CRIAÇÃO E EDIÇÃO

    function saveTask(task) {
        setTasks(previousTasks => {

            const exists = previousTasks.some(
                item => item.id === task.id
            );

            if (exists) {
                return previousTasks.map(item =>
                    item.id === task.id ? task : item
                );
            }

            return [...previousTasks, task];
        });

        closeModal();
    }

    // EXCLUSÃO

    function deleteTask(taskId) {
        setTasks(previousTasks =>
            previousTasks.filter(task => task.id !== taskId)
        );

        closeModal();
    }

    // MOVIMENTAÇÃO

    function moveTask(taskId, newStatus) {
        const validStatuses = [
            "todo",
            "progress",
            "completed"
        ];

        if (!validStatuses.includes(newStatus)) {
            return;
        }

        setTasks(previousTasks =>
            previousTasks.map(task =>
                task.id === taskId
                    ? { ...task, status: newStatus }
                    : task
            )
        );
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

                <KanbanBoard
                    tasks={tasks ?? []}
                    onEdit={openEditForm}
                    onDelete={openDeleteConfirm}
                    onMove={moveTask}
                    onDetails={openTaskDetails}
                />

            </main>

            {modal?.type === "form" && (
                <TaskForm
                    key={modal.taskId ?? "new"}
                    task={selectedTask}
                    onSave={saveTask}
                    onClose={closeModal}
                />
            )}

            {modal?.type === "details" && selectedTask && (
                <TaskDetails
                    task={selectedTask}
                    onEdit={openEditForm}
                    onDelete={openDeleteConfirm}
                    onClose={closeModal}
                />
            )}

            {modal?.type === "delete" && selectedTask && (
                <DeleteConfirm
                    task={selectedTask}
                    onConfirm={deleteTask}
                    onClose={cancelDelete}
                />
            )}

        </>
    );
}

export default App;