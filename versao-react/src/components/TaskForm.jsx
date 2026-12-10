import { useEffect, useRef } from "react";

function TaskForm({ onSave, onClose }) {
    const modalRef = useRef(null);

    useEffect(() => {
        const modal = modalRef.current;

        modal.showModal();

        return () => modal.close();
    }, []);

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

        const task = {
            id: crypto.randomUUID(),
            title: title,
            description: formData.get("description").trim(),
            priority: formData.get("priority"),
            status: formData.get("status")
        };

        onSave(task);
    }

    return (
        <dialog
            ref={modalRef}
            className="task-modal"
            aria-labelledby="modal-title"
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
        >
            <div className="modal-header">
                <h2 id="modal-title">Nova tarefa</h2>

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
                        placeholder="Digite o título da tarefa..."
                        onInput={(event) =>
                            event.currentTarget.setCustomValidity("")
                        }
                        required
                        autoFocus
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="task-description">Descrição</label>

                    <textarea
                        id="task-description"
                        name="description"
                        rows={4}
                        placeholder="Descreva a tarefa..."
                    />
                </div>

                <div className="form-row">

                    <div className="form-group">
                        <label htmlFor="task-priority">Prioridade</label>

                        <select
                            id="task-priority"
                            name="priority"
                            defaultValue="medium"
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
                            defaultValue="todo"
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
                        Guardar tarefa
                    </button>

                </div>
            </form>
        </dialog>
    );
}

export default TaskForm;