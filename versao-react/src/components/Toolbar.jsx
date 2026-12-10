import { useRef } from "react";

function Toolbar({
    onNewTask,
    searchTerm,
    onSearchChange,
    priorityFilter,
    onPriorityChange
}) {
    const searchRef = useRef(null);

    function clearSearch() {
        onSearchChange("");
        searchRef.current?.focus();
    }

    return (
        <section className="toolbar">

            <form
                className="search-form"
                onSubmit={event => event.preventDefault()}
            >
                <div className="search-field">

                    <input
                        ref={searchRef}
                        type="text"
                        id="search-input"
                        placeholder="Pesquisar tarefas..."
                        aria-label="Pesquisar tarefas"
                        value={searchTerm}
                        onChange={event =>
                            onSearchChange(event.target.value)
                        }
                    />

                    <button
                        type="button"
                        id="clear-search"
                        aria-label="Limpar pesquisa"
                        onClick={clearSearch}
                    >
                        ×
                    </button>

                </div>

                <button type="submit" className="btn-secondary">
                    Pesquisar
                </button>

            </form>

            <select
                id="priority-filter"
                aria-label="Filtrar por prioridade"
                value={priorityFilter}
                onChange={event =>
                    onPriorityChange(event.target.value)
                }
            >
                <option value="all">Todas as prioridades</option>
                <option value="high">Alta</option>
                <option value="medium">Média</option>
                <option value="low">Baixa</option>
            </select>

            <button
                type="button"
                id="new-task"
                className="btn-primary"
                onClick={onNewTask}
            >
                + Nova tarefa
            </button>

        </section>
    );
}

export default Toolbar;