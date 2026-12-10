function Toolbar({ onNewTask }) {
    return (
        <section className="toolbar">

            <form
                className="search-form"
                onSubmit={(event) => event.preventDefault()}
            >
                <div className="search-field">
                    <input
                        type="text"
                        id="search-input"
                        placeholder="Pesquisar tarefas..."
                        aria-label="Pesquisar tarefas"
                    />

                    <button
                        type="button"
                        id="clear-search"
                        aria-label="Limpar pesquisa"
                    >
                        ×
                    </button>
                </div>

                <button type="submit" className="btn-secondary">
                    Pesquisar
                </button>
            </form>

            <select id="priority-filter" aria-label="Filtrar por prioridade">
                <option value="all">Todas as prioridades</option>
                <option value="high">Alta</option>
                <option value="medium">Média</option>
                <option value="low">Baixa</option>
            </select>

            <button type="button" id="new-task" className="btn-primary" onClick={onNewTask}>
                + Nova tarefa
            </button>
        </section>
    );
}

export default Toolbar;
