import Modal from "./Modal.jsx";

function generateTaskId() {
    if (typeof crypto.randomUUID === "function") {
        return crypto.randomUUID();
    }

    return Array.from(
        crypto.getRandomValues(new Uint8Array(16)),
        byte => byte.toString(16).padStart(2, "0")
    ).join("");
}

function TaskForm({ task, onSave, onClose }) {
    const isEditing = Boolean(task);

    function handleSubmit(event) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const title = formData.get("title").trim();

        if (!title) {
            const input = event.currentTarget.elements.title;

            input.setCustomValidity("Informe o título da tarefa.");
            input.reportValidity();

            return;
        }

        const updatedTask = {
            id: task?.id ?? generateTaskId(),
            title: title,
            description: formData.get("description").trim(),
            priority: formData.get("priority"),
            status: formData.get("status")
        };

        onSave(updatedTask);
    }

    return (
        <Modal onClose={onClose} titleId="modal-title">

            <div className="modal-header">
                <h2 id="modal-title">
                    {isEditing ? "Editar tarefa" : "Nova tarefa"}
                </h2>

                <button
                    type="button"
                    className="modal-close"
                    aria-label="Fechar formulário"
                    onClick={onClose}
                >
                    ×
                </button>
            </div>

            <form id="task-form" onSubmit={handleSubmit}>

                <div className="form-group">
                    <label htmlFor="task-title">Título</label>

                    <input
                        type="text"
                        id="task-title"
                        name="title"
                        defaultValue={task?.title ?? ""}
                        placeholder="Digite o título da tarefa..."
                        onInput={(event) =>
                            event.currentTarget.setCustomValidity("")
                        }
                        required
                        autoFocus
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="task-description">
                        Descrição
                    </label>

                    <textarea
                        id="task-description"
                        name="description"
                        rows={4}
                        defaultValue={task?.description ?? ""}
                        placeholder="Descreva a tarefa..."
                    />
                </div>

                <div className="form-row">

                    <div className="form-group">
                        <label htmlFor="task-priority">
                            Prioridade
                        </label>

                        <select
                            id="task-priority"
                            name="priority"
                            defaultValue={task?.priority ?? "medium"}
                        >
                            <option value="low">Baixa</option>
                            <option value="medium">Média</option>
                            <option value="high">Alta</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="task-status">Estado</label>

                        <select
                            id="task-status"
                            name="status"
                            defaultValue={task?.status ?? "todo"}
                        >
                            <option value="todo">Por Fazer</option>
                            <option value="progress">Em Progresso</option>
                            <option value="completed">Concluída</option>
                        </select>
                    </div>

                </div>

                <div className="modal-actions">

                    <button
                        type="button"
                        className="btn-secondary"
                        onClick={onClose}
                    >
                        Cancelar
                    </button>

                    <button type="submit" className="btn-primary">
                        {isEditing
                            ? "Guardar alterações"
                            : "Guardar tarefa"}
                    </button>

                </div>

            </form>

        </Modal>
    );
}

export default TaskForm;