import { useState, useEffect, useRef } from "react";
import ActionIcon from "./ActionIcon.jsx";

function TaskCard({ task, onEdit, onDelete, onMove, onDetails }) {
    const [isMoveOpen, setIsMoveOpen] = useState(false);

    const cardRef = useRef(null);
    const moveButtonRef = useRef(null);

    const priorities = {
        high: "Alta",
        medium: "Média",
        low: "Baixa",
    };

    const statuses = {
        todo: "Por Fazer",
        progress: "Em Progresso",
        completed: "Concluída",
    };

    // FECHAMENTO DO MENU DE MOVIMENTAÇÃO

    useEffect(() => {
        if (!isMoveOpen) {
            return;
        }

        function handleOutsideClick(event) {
            if (!cardRef.current?.contains(event.target)) {
                setIsMoveOpen(false);
            }
        }

        function handleEscape(event) {
            if (event.key === "Escape") {
                setIsMoveOpen(false);
                moveButtonRef.current?.focus();
            }
        }

        document.addEventListener("pointerdown", handleOutsideClick);
        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("pointerdown", handleOutsideClick);

            document.removeEventListener("keydown", handleEscape);
        };
    }, [isMoveOpen]);

    function handleMove(status) {
        setIsMoveOpen(false);

        onMove(task.id, status);
    }

    return (
        <article
            ref={cardRef}
            className="task-card"
            data-id={task.id}
            onClick={() => {
                setIsMoveOpen(false);
                onDetails(task);
            }}
        >
            <span className={`task-priority priority-${task.priority}`}>
                {priorities[task.priority]}
            </span>

            <h3 className="task-title">
                <button
                    type="button"
                    className="task-title-button"
                    aria-label={`Ver detalhes de ${task.title}`}
                >
                    {task.title}
                </button>
            </h3>

            <p className="task-description">{task.description}</p>

            <div
                className="task-actions"
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    type="button"
                    className="task-action edit-task"
                    onClick={() => {
                        setIsMoveOpen(false);
                        onEdit(task);
                    }}
                >
                    <ActionIcon type="edit" />
                    <span>Editar</span>
                </button>

                <button
                    type="button"
                    className="task-action delete-task"
                    onClick={() => {
                        setIsMoveOpen(false);
                        onDelete(task);
                    }}
                >
                    <ActionIcon type="delete" />
                    <span>Excluir</span>
                </button>

                <button
                    ref={moveButtonRef}
                    type="button"
                    className="task-action move-task"
                    aria-expanded={isMoveOpen}
                    aria-controls={`move-menu-${task.id}`}
                    onClick={() => setIsMoveOpen((previous) => !previous)}
                >
                    <ActionIcon type="move" />
                    <span>Mover</span>
                </button>
            </div>

            <div
                id={`move-menu-${task.id}`}
                className="task-move-menu"
                hidden={!isMoveOpen}
                onClick={(event) => event.stopPropagation()}
            >
                <p className="move-menu-title">Mover tarefa para:</p>

                {Object.entries(statuses).map(([status, label]) => (
                    <button
                        key={status}
                        type="button"
                        className={`move-option move-option-${status}
                            ${task.status === status ? "current-status" : ""}`}
                        disabled={task.status === status}
                        onClick={() => handleMove(status)}
                    >
                        {label}
                        {task.status === status ? " ✓" : ""}
                    </button>
                ))}
            </div>
        </article>
    );
}

export default TaskCard;
