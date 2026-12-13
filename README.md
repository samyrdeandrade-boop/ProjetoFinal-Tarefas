TaskFlow Pro 1.0
Organize. Priorize. Realize.

1. Descrição do projeto
   O TaskFlow Pro é uma aplicação web de gerenciamento de tarefas destinada a freelancers e profissionais independentes.

O projeto é desenvolvido como atividade de avaliação do curso Full Stack Web Development da Master D.

A aplicação será implementada em três versões, mantendo aparência, funcionalidades e experiência de utilização equivalentes:

- jQuery
- React
- Angular
  Os dados serão armazenados localmente no navegador através do Local Storage, sem necessidade de backend ou banco de dados.

2. Objetivos

- Aplicar os conhecimentos adquiridos durante a formação.
- Comparar diferentes tecnologias de desenvolvimento frontend.
- Desenvolver uma aplicação funcional, intuitiva e responsiva.
- Aplicar boas práticas de programação.
- Garantir qualidade, organização e clareza do código.
- Proporcionar uma experiência de utilização consistente.
- Utilizar documentação técnica e versionamento incremental.

3. Funcionalidades obrigatórias
   Os itens marcados nas seções 3 e 4 correspondem à implementação jQuery. A equivalência nas versões React e Angular e a validação final em diferentes dispositivos e navegadores permanecem pendentes.

- [x] Criar tarefas com título, descrição, prioridade e estado.
- [x] Editar tarefas.
- [x] Excluir tarefas.
- [x] Alterar o estado das tarefas.
- [x] Organizar tarefas em colunas Kanban.
- [x] Guardar automaticamente os dados no Local Storage.
- [x] Pesquisar e filtrar tarefas.
- [x] Interface responsiva (implementada e testada inicialmente no simulador do Chrome; validação completa pendente).

4. Funcionalidades adicionais planejadas
   4.1. Dashboard

- [x] Indicador do total de tarefas.
- [x] Indicador de tarefas por fazer.
- [x] Indicador de tarefas em progresso.
- [x] Indicador de tarefas concluídas.
- [x] Indicadores interativos com filtros rápidos por estado.
- [x] Data e relógio em tempo real.
- [x] Adaptação dos indicadores a diferentes larguras de tela (validação final pendente).
      4.2. Pesquisa e filtros
- [x] Pesquisa instantânea.
- [x] Botão Pesquisar.
- [x] Suporte à tecla Enter.
- [x] Botão para limpar a pesquisa.
- [x] Filtro por prioridade.
- [x] Mensagem quando nenhuma tarefa for encontrada.
- [x] Pesquisa independente de acentos e letras maiúsculas.
- [x] Combinação simultânea dos filtros.
- [x] Indicador da quantidade de resultados encontrados.

**Decisão de implementação — 13/12/2026**

Durante o desenvolvimento da versão Angular, decidiu-se
remover o botão Pesquisar, uma vez que a pesquisa instantânea
já atualiza os resultados automaticamente durante a digitação.

A alteração simplifica a interface, elimina uma ação
redundante e melhora o aproveitamento do espaço disponível,
sem comprometer os requisitos do enunciado.

- [x] Remoção do botão Pesquisar na versão Angular.
- [ ] Aplicação da alteração na versão React.
- [ ] Aplicação da alteração na versão jQuery.
- [ ] Validação comparativa da responsividade.

A pesquisa instantânea, o botão de limpeza, o filtro por
prioridade e a combinação de filtros permanecem disponíveis.

      4.3. Gerenciamento de tarefas
- [x] Modal reutilizável para criação e edição.
- [x] Visualização dos detalhes das tarefas.
- [x] Validação dos campos do formulário.
- [x] Botão para seleção direta do estado.
- [x] Atualização automática dos indicadores.
- [x] Descrição resumida nos cartões.
- [x] Acesso aos detalhes através do teclado.
- [x] Ordenação automática das tarefas por prioridade.
- [x] Ícones SVG nas ações de edição, exclusão e movimentação.
- [x] Modal personalizado de confirmação de exclusão.
      As tarefas são ordenadas por prioridade em cada coluna: Alta, Média e Baixa. Em caso de empate, mantém-se a ordem de criação.
      4.4. Interações dos cartões
- [x] Drag and Drop no desktop.
- [x] Drag and Drop em dispositivos móveis (implementado; teste em dispositivo físico pendente).
- [x] Efeito visual de elevação dos cartões.
- [x] Efeito de Post-it durante o arraste.
- [x] Destaque visual da coluna de destino.
- [x] Efeito de encaixe suave na posição definida pela prioridade.
- [x] Retorno à posição original em caso de movimento inválido.
- [x] Clique simples para visualizar os detalhes.
- [x] Toque prolongado para ativar o arraste no mobile (450 ms; validação física pendente).
- [x] Rolagem automática durante o arraste.
- [x] Cancelamento do arraste com Esc.
- [x] Respeito à preferência de movimento reduzido nas animações de arraste.
      O arraste fica desativado quando apenas uma coluna está visível por causa do filtro de estado. A movimentação pelo botão permanece disponível. O clique duplo foi retirado do escopo para evitar conflitos com a visualização dos detalhes e reduzir a complexidade das três versões.
      4.5. Toast Notifications
- [x] Sistema reutilizável de notificações.
- [x] Notificação de criação de tarefa.
- [x] Notificação de edição de tarefa.
- [x] Notificação de mudança de estado.
- [x] Notificação de conclusão de tarefa.
- [x] Notificação de exclusão de tarefa.
- [x] Mensagens motivacionais profissionais e divertidas.
- [x] Banco local de 120 mensagens: 60 profissionais e 60 divertidas.
- [x] Seleção aleatória sem repetição consecutiva na mesma categoria e modo.
- [x] Notificação especial dourada ao concluir todas as tarefas, com símbolo de troféu.
- [x] Ícones e cores de acordo com cada ação.
- [x] Animações suaves de entrada e saída.
- [x] Fechamento automático das notificações motivacionais após quatro segundos.
- [x] Fechamento manual.
- [x] Barra indicadora do tempo restante.
- [x] Posicionamento responsivo.
- [x] Avisos de erro persistentes até o fechamento manual.
- [x] Exibição de avisos de erro dentro de modais abertos.
      O banco de mensagens é composto por seis categorias (criação, edição, exclusão, movimentação, conclusão individual e conclusão de todas as tarefas), com dez mensagens por categoria em cada modo motivacional. Não utiliza serviços externos nem inteligência artificial em tempo de execução.

A notificação especial substitui a notificação comum quando uma criação ou conclusão faz com que todas as tarefas existentes estejam concluídas. Não é disparada por pesquisas, filtros, carregamento da página ou exclusão da última tarefa pendente. Um quadro vazio não conta como conclusão.
4.6. Preferências do usuário

- [x] Modo Profissional (padrão): mensagens sérias e motivadoras.
- [x] Modo Divertido: mensagens motivadoras com criatividade e humor.
- [x] Modo Não Perturbe: desativa notificações motivacionais.
- [x] Persistência das preferências no Local Storage.
- [x] Apresentação de mensagens de erro importantes independentemente do modo selecionado.
- [x] Aviso informativo ao selecionar o modo Não Perturbe.
- [x] Confirmação de exclusão ativa em todos os modos.
      O modo Não Perturbe não desativa mensagens de erro nem confirmações de segurança. As preferências são guardadas automaticamente ao selecionar um modo.

5. Estados das tarefas
   Estado Descrição Cor
   Por Fazer Tarefas que ainda não foram iniciadas. Azul
   Em Progresso Tarefas em desenvolvimento. Amarelo
   Concluída Tarefas finalizadas. Verde

As tarefas são organizadas em três colunas no formato Kanban.

O usuário pode alterar o estado através do formulário de edição, do botão de movimentação ou do Drag and Drop, inclusive reabrindo tarefas concluídas. Os indicadores apresentam os totais globais, independentemente dos filtros ativos. 6. Níveis de prioridade
Prioridade Identificação visual
Alta Vermelho
Média Amarelo
Baixa Azul

As cores são acompanhadas de identificação textual para facilitar a acessibilidade. 7. Tecnologias previstas
7.1. Tecnologias gerais

- HTML5
- CSS3
- JavaScript
- TypeScript
- Local Storage
- Markdown
- Mermaid
- Git
- GitHub
  7.2. Versão jQuery
- jQuery (arquivo local jquery-4.1.0.min.js)
- Manipulação direta do DOM e delegação de eventos
- JavaScript e APIs nativas do navegador
- Local Storage e JSON
- Elemento HTML dialog
- Pointer Events, Touch Events e Web Animations API
- SVG para ícones
  O Drag and Drop e as notificações possuem arquivos próprios para separar responsabilidades. A lógica de negócio permanece no script.js. As futuras versões deverão adaptar a integração desses recursos ao ciclo de vida e à arquitetura de cada tecnologia.
  7.3. Versão React
- React
- Vite
- JavaScript
- JSX
- Componentes reutilizáveis
- Hooks
- useState
- useEffect
- Local Storage
  7.4. Versão Angular
- Angular
- Angular CLI
- TypeScript
- Componentes
- Services
- Data Binding
- Local Storage
  As dependências adicionais serão documentadas conforme forem introduzidas no projeto.

8. Estrutura do projeto
   ProjetoFinal-Tarefas/
   ├── docs/
   │ └── fluxo-geral.md
   │
   ├── versao-jquery/
   │ ├── index.html
   │ ├── style.css
   │ ├── jquery-4.1.0.min.js
   │ ├── messages.js
   │ ├── notifications.js
   │ ├── task-drag.js
   │ └── script.js
   │
   ├── versao-react/
   │
   ├── versao-angular/
   │
   ├── .gitignore
   └── README.md
   A estrutura acima apresenta os arquivos principais do projeto e será atualizada durante o desenvolvimento de cada versão.
   Arquivo Responsabilidade
   index.html Estrutura da interface e modais.
   style.css Identidade visual, layout, responsividade e animações.
   jquery-4.1.0.min.js Biblioteca jQuery distribuída localmente.
   messages.js Banco de 120 mensagens motivacionais.
   notifications.js Notificações, temporizadores e preferências.
   task-drag.js Gestos, arraste, rolagem e animação de encaixe.
   script.js Modelo de dados, CRUD, persistência, filtros e renderização.

9. Documentação e planejamento
   O planejamento inicial do projeto foi realizado através de um wireframe desenhado em papel A3.

O rascunho contempla:

- Arquitetura do projeto.
- Layout do dashboard.
- Organização das tarefas.
- Formulário de criação e edição.
- Interações dos cartões.
- Navegação e ações do usuário.
  A documentação técnica será complementada por fluxogramas digitais desenvolvidos com Mermaid.
  Fluxogramas
- [Fluxograma geral da aplicação](docs/fluxo-geral.md)
  Documentação adicional prevista
- Fluxograma de criação e edição.
- Fluxograma de exclusão.
- Fluxograma de mudança de estado.
- Fluxograma de pesquisa e filtros.
- Fluxograma de persistência dos dados.
- Fluxograma de notificações e preferências.
- Registro da evolução do wireframe até a implementação final.

10. Identidade visual
    O TaskFlow Pro utiliza uma identidade visual moderna, com fundo escuro e dourado como cor principal. A paleta semântica complementa os rótulos textuais.
    Cor Código Aplicação
    Fundo escuro #101114 Fundo da aplicação
    Superfície #1C1E23 Painéis e modais
    Dourado #FACC15 Identidade, prioridade média, Em Progresso e celebrações
    Azul #60A5FA Por Fazer, prioridade baixa e informações
    Verde #4ADE80 Concluída e confirmações positivas
    Vermelho #F87171 Prioridade alta, exclusão e erros
    Branco #F4F4F5 Texto principal e total de tarefas

Princípios de design

- Consistência visual.
- Hierarquia das informações.
- Interface intuitiva.
- Responsividade.
- Acessibilidade.
- Animações suaves.
- Feedback visual das ações do usuário.
- Clareza e simplicidade.
  As três versões deverão apresentar aparência e experiência de utilização equivalentes.

11. Ordem de desenvolvimento
    O projeto será desenvolvido na seguinte sequência:
1. Preparação do ambiente.
1. Desenvolvimento da versão jQuery.
1. Desenvolvimento da versão React.
1. Desenvolvimento da versão Angular.
1. Padronização visual e funcional.
1. Testes comparativos.
1. Revisão e documentação definitiva.
1. Preparação da entrega final.
   A versão jQuery será utilizada como referência visual e funcional para as versões React e Angular.
1. Ordem de implementação das funcionalidades
   A sequência de referência, ajustada durante a implementação jQuery, será:
1. Modelo de dados e arquitetura.
1. Estrutura HTML e layout principal.
1. Identidade visual e CSS.
1. Formulário de criação de tarefas.
1. Criação e apresentação das tarefas.
1. Persistência no Local Storage.
1. Edição e exclusão.
1. Mudança de estado e organização Kanban.
1. Pesquisa, filtros e indicadores interativos.
1. Visualização dos detalhes por clique simples e teclado.
1. Drag and Drop e efeito Post-it.
1. Ordenação automática por prioridade.
1. Toast Notifications e celebração de conclusão.
1. Preferências e modo Não Perturbe.
1. Ícones e confirmação personalizada de exclusão.
1. Responsividade e acessibilidade.
1. Testes, documentação e revisão.
   Indicadores, data e relógio foram iniciados juntamente com o layout da versão jQuery e serão integrados conforme a arquitetura das outras versões.

As funcionalidades obrigatórias terão prioridade sobre os refinamentos adicionais. 13. Metodologia de desenvolvimento
O desenvolvimento será realizado de forma incremental, seguindo as seguintes etapas:

1. Planejamento.
2. Definição da responsabilidade de cada elemento.
3. Implementação do código.
4. Testes funcionais.
5. Correção de problemas.
6. Atualização da documentação.
7. Registro das alterações através de commits.
   Cada funcionalidade deverá ser testada antes de ser considerada concluída.
8. Versionamento
   O projeto utilizará Git como sistema de controle de versão e GitHub como plataforma de armazenamento do repositório.

Será utilizado um único repositório para organizar as três versões da aplicação.

Os commits serão escritos em inglês, seguindo uma convenção de nomenclatura baseada em Conventional Commits.
Exemplos

- chore: initialize project
- feat: implement task creation
- fix: resolve task validation issue
- style: improve responsive layout
- refactor: simplify task management
- docs: update project documentation
- test: validate application features

15. Progresso do projeto
    Preparação

- [x] Análise do enunciado.
- [x] Planejamento inicial.
- [x] Wireframe em papel A3.
- [x] Definição das funcionalidades.
- [x] Criação da estrutura de pastas.
- [x] Criação do .gitignore.
- [x] Criação do fluxograma geral.
- [x] Documentação inicial.
- [x] Inicialização do Git.
- [x] Primeiro commit.
      Desenvolvimento
- [x] Implementação funcional da versão jQuery (07/12/2026; revisão final pendente).
- [ ] Versão React.
- [ ] Versão Angular.
- [ ] Padronização visual e funcional.

### Desenvolvimento da versão React

- [x] Configuração do ambiente React com Vite.
- [x] Reaproveitamento da identidade visual da versão jQuery.
- [x] Estrutura de componentes reutilizáveis.
- [x] Cabeçalho com data e relógio em tempo real.
- [x] Dashboard com indicadores dinâmicos.
- [x] Estrutura da barra de pesquisa e filtros.
- [x] Organização das tarefas em colunas Kanban.
- [x] Gerenciamento de estado com useState.
- [x] Comunicação entre componentes através de props.
- [x] Renderização dinâmica e condicional.
- [x] Formulário de criação de tarefas.
- [x] Persistência no Local Storage com useEffect.
- [x] Edição de tarefas.
- [x] Exclusão de tarefas.
- [x] Movimentação de tarefas.
- [x] Visualização dos detalhes.
- [x] Componente reutilizável de modal.
- [x] Confirmação personalizada de exclusão.
- [x] Pesquisa e filtros funcionais.
- [x] Ordenação por prioridade.
- [x] Indicadores interativos do Dashboard.
- [x] Pesquisa independente de acentos e maiúsculas.
- [x] Combinação simultânea dos filtros.
- [x] Contador dinâmico de resultados.
- [x] Inputs controlados pelo estado do React.
- [x] Drag and Drop e efeito Post-it.
- [x] Custom Hook useTaskDrag.
- [x] Destaque visual da coluna de destino.
- [x] Animação de encaixe e retorno dos cartões.
- [x] Rolagem automática durante o arraste.
- [x] Limpeza de eventos e temporizadores.
- [x] Validação do toque prolongado em dispositivo móvel físico.
- [x] Sistema de notificações.
- [x] Preferências do usuário.
- [x] Banco de 120 mensagens motivacionais.
- [x] Modos Profissional, Divertido e Não Perturbe.
- [x] Celebração especial de todas as tarefas concluídas.
- [x] Persistência das preferências no Local Storage.
- [x] Custom Hook useNotifications.
- [x] Componentes reutilizáveis Toast e ToastContainer.
- [x] Compartilhamento de notificações através da Context API.
- [x] Tratamento de erros de armazenamento.
- [x] Preservação dos dados anteriores em caso de falha de gravação.
- [x] Validação da responsividade.
- [x] Ícones SVG reutilizáveis.
- [x] Limpeza dos arquivos demonstrativos.
- [x] Validação da responsividade em navegador.
- [x] Revisão do código com ESLint.
- [x] Build de produção.
- [x] Teste da versão de produção.
- [x] Documentação específica da versão React.
- [ ] Validação em dispositivo móvel físico.
- [ ] Testes entre diferentes navegadores.
- [ ] Simulação de falhas de armazenamento.

### Desenvolvimento da versão Angular

- [x] Configuração do ambiente Angular com Angular CLI.
- [x] Arquitetura baseada em componentes Standalone.
- [x] Modelo de dados com interfaces e tipos TypeScript.
- [x] Service centralizado para gerenciamento de tarefas.
- [x] Gerenciamento de estado com Signals.
- [x] Estado derivado e indicadores com computed().
- [x] Implementação das operações CRUD no Service.
- [x] Movimentação de tarefas entre estados.
- [x] Persistência no Local Storage.
- [x] Tratamento de erros de armazenamento.
- [x] Preservação dos dados anteriores em caso de falha de gravação.
- [x] Pesquisa independente de acentos e maiúsculas.
- [x] Combinação de filtros por estado e prioridade.
- [x] Ordenação automática por prioridade.
- [x] Lógica de celebração de todas as tarefas concluídas.
- [x] Retornos tipados para integração com as notificações.
- [x] Verificação inicial de compilação TypeScript.
- [x] Implementação de 10 testes automatizados do TaskService.
- [x] Execução bem-sucedida dos 12 testes automatizados (13/12/2026).
- [x] Reaproveitamento do CSS da versão React.
- [x] Implementação do cabeçalho com data e relógio.
- [x] Dashboard com indicadores dinâmicos.
- [x] Indicadores interativos com filtros por estado.
- [x] Barra de pesquisa e filtro por prioridade.
- [x] Componentes reutilizáveis de ícones SVG.
- [x] Estrutura dos cartões de tarefas.
- [x] Organização das colunas Kanban.
- [x] Integração dos componentes com o TaskService.
- [x] Contador dinâmico de resultados.
- [x] Validação inicial do layout no navegador.
- [x] Remoção do botão Pesquisar.
- [x] Validação dos cartões com tarefas reais.
- [x] Componente reutilizável de modal com ng-content.
- [x] Formulário reutilizável de criação e edição.
- [x] Geração de identificadores únicos.
- [x] Validação dos campos do formulário.
- [x] Visualização dos detalhes das tarefas.
- [x] Confirmação personalizada de exclusão.
- [x] Controle dos modais através de Signals.
- [x] Movimentação de tarefas pelo botão Mover.
- [x] Reabertura de tarefas concluídas.
- [x] Fechamento dos modais com Escape.
- [x] Validação funcional das operações CRUD.
- [x] Validação da persistência após atualização da página.
- [x] Build intermediário sem erros ou avisos.
- [x] Diretiva Standalone reutilizável para Drag and Drop.
- [x] Adaptação da lógica de arraste do React para TypeScript.
- [x] Drag and Drop no desktop.
- [x] Drag and Drop no simulador mobile do Chrome.
- [x] Toque prolongado de 450 ms.
- [x] Efeito visual de Post-it.
- [x] Destaque da coluna de destino.
- [x] Animação de encaixe e retorno dos cartões.
- [x] Rolagem automática durante o arraste.
- [x] Cancelamento do arraste com Escape.
- [x] Prevenção de cliques acidentais após o arraste.
- [x] Bloqueio do arraste quando apenas uma coluna está visível.
- [x] Limpeza de eventos e temporizadores.
- [x] Build intermediário sem erros.
- [x] Modelo de dados das notificações com TypeScript.
- [x] Reaproveitamento das 120 mensagens motivacionais.
- [x] Service centralizado de notificações com Signals.
- [x] Componentes reutilizáveis Toast e ToastContainer.
- [x] Injeção de dependências para compartilhamento das notificações.
- [x] Seleção aleatória de mensagens sem repetição consecutiva.
- [x] Fechamento automático e manual das notificações.
- [x] Barra indicadora do tempo restante.
- [x] Limpeza dos temporizadores.
- [x] Celebração especial de todas as tarefas concluídas.
- [x] Modal de preferências.
- [x] Modo Profissional.
- [x] Modo Divertido.
- [x] Modo Não Perturbe.
- [x] Persistência das preferências no Local Storage.
- [x] Integração das notificações com as operações CRUD.
- [x] Integração das notificações com o Drag and Drop.
- [x] Estrutura de notificações de erro dentro dos modais.
- [x] Validação funcional das notificações e preferências.
- [x] Implementação funcional da versão Angular concluída em 13/12/2026.
- [ ] Validação do Drag and Drop em dispositivo móvel físico.
- [ ] Validação completa da responsividade.
- [x] Validação de recuperação dos dados e falhas de armazenamento.
- [x] Integração dos formulários e modais com o TaskService.
- [x] Atualização dos testes dos componentes Angular.
- [x] Configuração dos inputs obrigatórios nos testes.
- [x] Função reutilizável para simulação do elemento HTML dialog.
- [x] Validação de 18 arquivos de testes.
- [x] Aprovação dos 28 testes automatizados (13/12/2026).
- [x] Simulação de falha de gravação no Local Storage.
- [x] Validação das notificações de erro dentro dos modais.
- [x] Recuperação após falha de gravação.
- [x] Revisão da estrutura de arquivos.
- [x] Build final de produção.
- [x] Execução da versão compilada através de servidor HTTP local.
- [x] Validação funcional da versão de produção.

      Controle de qualidade — jQuery
      Testes funcionais realizados durante o desenvolvimento no Chrome, com confirmação do autor:
- [x] Criação de tarefas e validação do formulário.
- [x] Edição e exclusão, incluindo confirmação personalizada.
- [x] Mudança de estado e atualização dos indicadores.
- [x] Persistência dos dados após atualização da página.
- [x] Pesquisa e filtros combinados.
- [x] Ordenação por prioridade.
- [x] Visualização dos detalhes.
- [x] Drag and Drop no desktop e efeitos Post-it.
- [x] Notificações e preferências do usuário.
- [x] Celebração especial ao concluir todas as tarefas.
- [x] Verificações iniciais de navegação por teclado.
- [x] Verificação inicial da interface no simulador mobile do Chrome.
      Validações e revisão ainda pendentes:
- [ ] Testes de toque prolongado e arraste em celular físico.
- [ ] Validação completa da responsividade em diferentes larguras e níveis de zoom.
- [ ] Revisão completa de acessibilidade.
- [ ] Testes de compatibilidade entre navegadores.
- [ ] Consolidação de regras CSS duplicadas e revisão do JavaScript.
- [ ] Revisão do fluxograma geral para refletir o escopo final.
      Controle de qualidade — React e Angular
- [ ] Testes funcionais de cada versão.
- [ ] Revisão da integração dos gestos, eventos e ciclo de vida.
- [ ] Validação dos builds.
- [ ] Testes comparativos de funcionalidade, aparência, responsividade e acessibilidade.
      Entrega
- [ ] Documentação definitiva.
- [ ] Publicação no GitHub.
- [ ] Preparação do arquivo ZIP.
- [ ] Teste de execução a partir do arquivo ZIP.
- [ ] Entrega para avaliação.

16. Critérios de avaliação
    Critério Peso
    Funcionalidades da versão jQuery 15%
    Funcionalidades da versão React 15%
    Funcionalidades da versão Angular 15%
    Qualidade e clareza do código 20%
    Interface e experiência do usuário 15%
    Organização e estrutura da entrega 20%
    Total 100%

17. Instruções de execução
    As instruções de instalação e execução serão adicionadas conforme cada versão for desenvolvida.
    Versão jQuery
    Requisitos: navegador moderno, como Chrome, Edge ou Firefox, e um servidor HTTP local. O VS Code com a extensão Live Server é a opção utilizada durante o desenvolvimento. Não são necessários Node.js, npm, banco de dados ou backend para esta versão.
18. Abra a pasta ProjetoFinal-Tarefas no VS Code.
19. Abra versao-jquery/index.html.
20. Clique com o botão direito sobre o arquivo e selecione Open with Live Server.
21. A aplicação será aberta no navegador. No ambiente utilizado durante o desenvolvimento, o endereço é:
    http://127.0.0.1:5500/versao-jquery/index.html
    O endereço e a porta podem variar conforme a configuração do servidor.
    A biblioteca jQuery e os demais scripts são distribuídos localmente, sem necessidade de baixar dependências ou acessar serviços externos. Após disponibilizar os arquivos e iniciar o servidor local, a aplicação pode funcionar sem conexão com a internet.

Utilize um endereço local como localhost ou 127.0.0.1, em vez de depender da abertura direta do HTML pelo protocolo file://. O projeto utiliza crypto.randomUUID() e Local Storage, cujo funcionamento pode depender do contexto de segurança e do endereço utilizado.

Dados locais:

- Tarefas: taskflow-pro-jquery-tasks.
- Preferências: taskflow-pro-jquery-notification-mode.
  Os dados ficam vinculados ao navegador, perfil e origem (protocolo, domínio e porta). Não são sincronizados entre dispositivos nem incluídos automaticamente no ZIP. Limpar os dados do site pode apagar as tarefas e preferências armazenadas.
  Versão React
  Em preparação.
  Versão Angular
  Em preparação.

18. Autor
    Samyr de Andrade Benício da Silva

Estudante de Full Stack Web Development - Master D. 19. Estado do projeto
Em desenvolvimento.

- Produto: TaskFlow Pro
- Versão planejada: 1.0
- Implementação jQuery: concluída em 07/12/2026.
- Fase atual: preparação para a implementação React.
- Pendências jQuery: revisão do código, validação física em mobile, compatibilidade entre navegadores e revisão final da documentação.
- Implementações React e Angular: pendentes.
- Finalidade: atividade de avaliação e portfólio profissional
  TaskFlow Pro — Organize. Priorize. Realize.
