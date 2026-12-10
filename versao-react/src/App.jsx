
import { useState } from "react";
import "./App.css";

import Header from "./components/Header.jsx";
import Dashboard from "./components/Dashboard.jsx";
import Toolbar from "./components/Toolbar.jsx";
import KanbanBoard from "./components/KanbanBoard.jsx";
import TaskForm from "./components/TaskForm.jsx";
import TaskDetails from "./components/TaskDetails.jsx";
import DeleteConfirm from "./components/DeleteConfirm.jsx";
import PreferencesModal from "./components/PreferencesModal.jsx";
import ToastContainer from "./components/ToastContainer.jsx";

import useNotifications from "./hooks/useNotifications.js";
import NotificationContext from "./data/NotificationContext.js";

const STORAGE_KEY = "taskflow-pro-react-tasks";

const PRIORITY_ORDER = {
    high: 1,
    medium: 2,
    low: 3
};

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

// NORMALIZAÇÃO DO TEXTO

function normalizeText(text) {

    return String(text ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

// VERIFICAR CONCLUSÃO DE TODAS AS TAREFAS

function areAllTasksCompleted(taskList) {

    return taskList.length > 0 &&
        taskList.every(task => task.status === "completed");
}

function App() {

    // ESTADOS

    const [tasks, setTasks] = useState(loadTasks);

    const [modal, setModal] = useState(null);

    const [searchTerm, setSearchTerm] = useState("");

    const [priorityFilter, setPriorityFilter] = useState("all");

    const [statusFilter, setStatusFilter] = useState("all");

    // SISTEMA DE NOTIFICAÇÕES

    const {
        mode,
        notifications,
        notifyTask,
        notifyError,
        dismiss,
        changeMode
    } = useNotifications();

    const selectedTask = tasks?.find(
        task => task.id === modal?.taskId
    );

    // PESQUISA, FILTROS E ORDENAÇÃO

    const normalizedSearch = normalizeText(searchTerm);

    const hasFilters =
        normalizedSearch !== "" ||
        priorityFilter !== "all";

    const filteredTasks = (tasks ?? [])
        .filter(task => {

            const matchesSearch =
                normalizeText(task.title).includes(normalizedSearch) ||
                normalizeText(task.description).includes(normalizedSearch);

            const matchesPriority =
                priorityFilter === "all" ||
                task.priority === priorityFilter;

            const matchesStatus =
                statusFilter === "all" ||
                task.status === statusFilter;

            return matchesSearch &&
                   matchesPriority &&
                   matchesStatus;
        })
        .sort((a, b) =>
            PRIORITY_ORDER[a.priority] -
            PRIORITY_ORDER[b.priority]
        );

    // PERSISTÊNCIA E ATUALIZAÇÃO DOS DADOS

    function updateTasks(updatedTasks, action) {

        if (tasks === null) {

            notifyError(
                "O armazenamento não está disponível."
            );

            return false;
        }

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(updatedTasks)
            );

        } catch (error) {

            console.error("Erro ao guardar tarefas:", error);

            notifyError(
                "Não foi possível guardar as alterações. Tente novamente."
            );

            return false;
        }

        const wasCompleted = areAllTasksCompleted(tasks);

        const isCompleted = areAllTasksCompleted(updatedTasks);

        let notificationAction = action;

        if (
            (action === "completed" || action === "created") &&
            !wasCompleted &&
            isCompleted
        ) {
            notificationAction = "allCompleted";
        }

        setTasks(updatedTasks);

        notifyTask(notificationAction);

        return true;
    }

    // CONTROLE DOS MODAIS

    function openTaskForm() {

        if (tasks === null) {
            notifyError("O armazenamento não está disponível.");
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

    function openPreferences() {

        setModal({
            type: "preferences"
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

        if (tasks === null) return;

        const previousTask = tasks.find(
            item => item.id === task.id
        );

        let updatedTasks;

        let action = "created";

        if (previousTask) {

            updatedTasks = tasks.map(item =>
                item.id === task.id ? task : item
            );

            action = "edited";

            if (
                previousTask.status !== "completed" &&
                task.status === "completed"
            ) {
                action = "completed";
            }

        } else {

            updatedTasks = [...tasks, task];
        }

        if (updateTasks(updatedTasks, action)) {

            closeModal();
        }
    }

    // EXCLUSÃO

    function deleteTask(taskId) {

        if (tasks === null) return;

        if (!tasks.some(task => task.id === taskId)) {
            return;
        }

        const updatedTasks = tasks.filter(
            task => task.id !== taskId
        );

        if (updateTasks(updatedTasks, "deleted")) {

            closeModal();
        }
    }

    // MOVIMENTAÇÃO

    function moveTask(taskId, newStatus) {

        if (tasks === null) return false;

        const validStatuses = [
            "todo",
            "progress",
            "completed"
        ];

        if (!validStatuses.includes(newStatus)) {
            return false;
        }

        const task = tasks.find(
            item => item.id === taskId
        );

        if (!task || task.status === newStatus) {
            return false;
        }

        const updatedTasks = tasks.map(item =>
            item.id === taskId
                ? { ...item, status: newStatus }
                : item
        );

        const action = newStatus === "completed"
            ? "completed"
            : "moved";

        return updateTasks(updatedTasks, action);
    }

    // INTERFACE

    return (

        <NotificationContext.Provider
            value={{ notifications, dismiss }}
        >

            <Header onOpenPreferences={openPreferences} />

            <main className="dashboard">

                {tasks === null && (
                    <p role="alert">
                        Não foi possível recuperar as tarefas guardadas.
                        A criação está temporariamente indisponível.
                    </p>
                )}

                <Dashboard
                    tasks={tasks ?? []}
                    statusFilter={statusFilter}
                    onStatusChange={setStatusFilter}
                />

                <Toolbar
                    onNewTask={openTaskForm}
                    searchTerm={searchTerm}
                    onSearchChange={setSearchTerm}
                    priorityFilter={priorityFilter}
                    onPriorityChange={setPriorityFilter}
                />

                <p className="filter-results" role="status">
                    A mostrar {filteredTasks.length} de{" "}
                    {tasks?.length ?? 0} tarefas.
                </p>

                <KanbanBoard
                    tasks={filteredTasks}
                    statusFilter={statusFilter}
                    hasFilters={hasFilters}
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

            {modal?.type === "preferences" && (
                <PreferencesModal
                    mode={mode}
                    onModeChange={changeMode}
                    onClose={closeModal}
                />
            )}

            <ToastContainer
                notifications={notifications}
                onDismiss={dismiss}
                showErrors={modal === null}
            />

        </NotificationContext.Provider>
    );
}

export default App;
