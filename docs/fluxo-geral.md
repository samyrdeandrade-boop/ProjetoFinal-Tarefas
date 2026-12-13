# TaskFlow Pro 1.0 — Fluxograma geral

## Fluxo de funcionamento da aplicação

O fluxograma representa a lógica funcional compartilhada pelas
três versões do TaskFlow Pro: jQuery, React e Angular.

Embora cada versão utilize uma arquitetura diferente, todas
seguem o mesmo fluxo de utilização e gerenciamento de tarefas.

```mermaid
flowchart TD

    A([Iniciar aplicação]) --> B[Carregar tarefas e preferências do Local Storage]

    B --> C{Leitura das tarefas bem-sucedida?}

    C -->|Sim| D[Apresentar Dashboard]
    C -->|Não| E[Informar erro e impedir alterações nas tarefas]
    E --> D

    D --> F{Ação do usuário}

    F --> G[Criar tarefa]
    F --> H[Editar tarefa]
    F --> I[Visualizar detalhes]
    F --> J[Excluir tarefa]
    F --> K[Mover tarefa]
    F --> L[Pesquisar ou filtrar]
    F --> M[Alterar preferências]

    G --> N[Preencher formulário]
    H --> N

    N --> O{Dados válidos?}
    O -->|Não| N
    O -->|Sim| R[Preparar atualização dos dados]

    I --> D

    J --> P{Confirmar exclusão?}
    P -->|Não| D
    P -->|Sim| R

    K --> Q{Movimentação válida?}
    Q -->|Não| D
    Q -->|Sim| R

    R --> S[Tentar guardar no Local Storage]

    S --> T{Gravação bem-sucedida?}

    T -->|Não| U[Preservar dados anteriores e exibir erro]
    U --> D

    T -->|Sim| V[Atualizar tarefas e indicadores]

    V --> W[Aplicar filtros e ordenar por prioridade]

    W --> X{Modo Não Perturbe?}

    X -->|Sim| D
    X -->|Não| Y{Ação gera conclusão de todas as tarefas?}

    Y -->|Sim| Z[Exibir notificação especial dourada]
    Y -->|Não| AA[Exibir notificação da ação]

    Z --> D
    AA --> D

    L --> AB[Atualizar resultados da pesquisa e filtros]
    AB --> D

    M --> AC[Selecionar modo de notificações]
    AC --> AD{Preferência guardada com sucesso?}

    AD -->|Sim| AE[Aplicar modo selecionado]
    AD -->|Não| AF[Manter preferência anterior e exibir erro]

    AE --> D
    AF --> D
```

## Regras complementares

- As tarefas são organizadas em três estados: Por Fazer,
  Em Progresso e Concluída.
- A ordenação considera as prioridades Alta, Média e Baixa.
- A pesquisa é instantânea e pode ser combinada com os
  filtros de prioridade e estado.
- A movimentação pode ser realizada pelo formulário,
  pelo botão Mover ou por Drag and Drop.
- O armazenamento dos dados ocorre antes da confirmação
  das alterações na interface.
- O modo Não Perturbe desativa mensagens motivacionais,
  mas mantém avisos de erro e confirmações de segurança.
- A celebração especial ocorre quando uma criação ou
  conclusão resulta em todas as tarefas concluídas.
- Pesquisas, filtros e carregamento da aplicação não
  disparam notificações motivacionais.
- Cada versão possui armazenamento local independente.

## Arquiteturas de implementação

| Versão | Abordagem |
| --- | --- |
| jQuery | Manipulação do DOM e delegação de eventos |
| React | Componentes, Hooks, estado e Context API |
| Angular | Componentes Standalone, Services, Signals e diretivas |

O comportamento funcional permanece equivalente nas três versões.

---

TaskFlow Pro 1.0 — Organize. Priorize. Realize.