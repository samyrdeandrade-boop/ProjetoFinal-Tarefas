
# TaskFlow Pro 1.0 — Fluxo geral

```mermaid
flowchart TD
    A([Iniciar aplicação]) --> B[Carregar tarefas do Local Storage]
    B --> C[Apresentar Dashboard]
    C --> D{Ação do usuário}

    D --> E[Criar tarefa]
    D --> F[Editar tarefa]
    D --> G[Excluir tarefa]
    D --> H[Mover tarefa]
    D --> I[Pesquisar ou filtrar]

    E --> J[Atualizar dados]
    F --> J
    G --> J
    H --> J

    J --> K[Salvar no Local Storage]
    K --> L[Atualizar interface]
    L --> M{Notificações ativadas?}

    M -->|Sim| N[Exibir Toast]
    M -->|Não| C
    N --> C
    I --> C
```
