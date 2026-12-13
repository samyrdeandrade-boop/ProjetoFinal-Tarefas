# TaskFlow Pro 1.0

**Organize. Priorize. Realize.**

Aplicação web de gerenciamento de tarefas desenvolvida como
atividade de avaliação do curso Full Stack Web Development
da Master D.

## 1. Apresentação do projeto

O TaskFlow Pro é uma aplicação destinada a freelancers e
profissionais independentes, desenvolvida para facilitar a
organização, priorização e acompanhamento das tarefas diárias.

A aplicação utiliza um quadro Kanban e foi desenvolvida em três
versões independentes:

- jQuery
- React
- Angular

As três versões apresentam aparência, funcionalidades e
experiência de utilização equivalentes, respeitando as
características e arquiteturas de cada tecnologia.

Os dados são armazenados localmente no navegador, sem
necessidade de backend, banco de dados ou serviços externos
durante a utilização.

## 2. Objetivos

- Aplicar os conhecimentos adquiridos durante a formação.
- Comparar diferentes tecnologias de desenvolvimento frontend.
- Desenvolver uma aplicação funcional, intuitiva e responsiva.
- Aplicar boas práticas de programação.
- Separar responsabilidades e organizar o código.
- Implementar persistência local de dados.
- Proporcionar uma experiência de utilização consistente.
- Utilizar documentação técnica e versionamento incremental.

## 3. Funcionalidades

### 3.1. Funcionalidades obrigatórias

- Criação de tarefas.
- Edição de tarefas.
- Exclusão de tarefas.
- Alteração do estado das tarefas.
- Organização das tarefas em colunas Kanban.
- Pesquisa e filtragem.
- Persistência dos dados no Local Storage.
- Interface responsiva.

Cada tarefa possui:

- Identificador único.
- Título obrigatório.
- Descrição.
- Prioridade.
- Estado.

### 3.2. Dashboard

- Indicador do total de tarefas.
- Indicador de tarefas por fazer.
- Indicador de tarefas em progresso.
- Indicador de tarefas concluídas.
- Indicadores interativos com filtros rápidos por estado.
- Atualização automática dos indicadores.
- Data e relógio em tempo real no desktop.

### 3.3. Pesquisa e filtros

- Pesquisa instantânea por título e descrição.
- Pesquisa independente de acentos e letras maiúsculas.
- Botão para limpar a pesquisa.
- Filtro por prioridade.
- Filtro por estado através dos indicadores.
- Combinação simultânea dos filtros.
- Contador dinâmico de resultados.
- Mensagem quando nenhuma tarefa for encontrada.

O botão Pesquisar, inicialmente previsto no planejamento,
foi removido das três versões em 13/12/2026, pois a pesquisa
instantânea já atualiza os resultados durante a digitação.

Esta decisão simplificou a interface e melhorou o
aproveitamento do espaço disponível.

### 3.4. Gerenciamento de tarefas

- Formulário reutilizável de criação e edição.
- Validação dos campos do formulário.
- Visualização dos detalhes das tarefas.
- Descrição resumida nos cartões.
- Visualização da descrição completa.
- Confirmação personalizada de exclusão.
- Movimentação através do formulário ou do botão Mover.
- Reabertura de tarefas concluídas.
- Ícones SVG nas ações dos cartões.
- Ordenação automática por prioridade.

### 3.5. Drag and Drop

- Movimentação de tarefas através do arraste.
- Efeito visual de Post-it durante o arraste.
- Destaque da coluna de destino.
- Animação de encaixe dos cartões.
- Retorno à posição original em movimentos inválidos.
- Rolagem automática durante o arraste.
- Cancelamento com a tecla Escape.
- Toque prolongado de 450 ms para iniciar o arraste no mobile.
- Prevenção de cliques acidentais após o arraste.
- Respeito à preferência de movimento reduzido.

Quando apenas uma coluna está visível devido ao filtro
de estado, o Drag and Drop fica desativado.

A movimentação através do botão Mover permanece disponível.

O toque prolongado e o arraste mobile foram validados no
simulador do Chrome. A validação em dispositivos físicos
permanece como melhoria futura.

### 3.6. Sistema de notificações

O TaskFlow Pro possui um sistema reutilizável de
Toast Notifications para fornecer feedback sobre as
ações realizadas pelo usuário.

São apresentadas notificações nas seguintes situações:

- Criação de tarefas.
- Edição de tarefas.
- Exclusão de tarefas.
- Movimentação de tarefas.
- Conclusão de tarefas.
- Conclusão de todas as tarefas.
- Erros de armazenamento.

Características das notificações:

- Ícones e cores associados ao tipo de ação.
- Animações de entrada e saída.
- Fechamento automático das notificações motivacionais
  após quatro segundos.
- Barra indicadora do tempo restante.
- Fechamento manual.
- Posicionamento responsivo.
- Avisos de erro persistentes até o fechamento manual.
- Apresentação de erros dentro dos modais.

### 3.7. Banco de mensagens motivacionais

A aplicação possui um banco local de 120 mensagens,
distribuídas da seguinte forma:

| Categoria | Profissional | Divertido |
| --- | ---: | ---: |
| Criação | 10 | 10 |
| Edição | 10 | 10 |
| Exclusão | 10 | 10 |
| Movimentação | 10 | 10 |
| Conclusão individual | 10 | 10 |
| Conclusão de todas as tarefas | 10 | 10 |
| **Total** | **60** | **60** |

As mensagens são selecionadas aleatoriamente, evitando
repetições consecutivas dentro da mesma categoria e modo.

O sistema não utiliza APIs externas nem inteligência
artificial em tempo de execução.

### 3.8. Preferências do usuário

| Modo | Comportamento |
| --- | --- |
| Profissional | Mensagens sérias e motivadoras. |
| Divertido | Mensagens criativas e bem-humoradas. |
| Não Perturbe | Desativa notificações motivacionais. |

O modo Profissional é utilizado por padrão.

As preferências são armazenadas automaticamente no
Local Storage.

O modo Não Perturbe não desativa mensagens de erro
nem confirmações de segurança.

### 3.9. Celebração especial

Quando uma criação ou conclusão de tarefa faz com que todas
as tarefas existentes estejam concluídas, a aplicação
apresenta uma notificação especial dourada com um troféu.

A celebração substitui a notificação comum da ação.

Não é disparada nas seguintes situações:

- Carregamento da aplicação.
- Pesquisa ou filtragem.
- Exclusão da última tarefa pendente.
- Quadro sem tarefas.

As preferências de notificações também são respeitadas
durante a celebração.

## 4. Regras de negócio

### 4.1. Estados das tarefas

| Estado | Valor interno | Cor |
| --- | --- | --- |
| Por Fazer | todo | Azul |
| Em Progresso | progress | Amarelo |
| Concluída | completed | Verde |

As tarefas são distribuídas em três colunas Kanban.

É possível movimentar tarefas entre os diferentes estados,
inclusive reabrir tarefas anteriormente concluídas.

Os indicadores apresentam os totais globais,
independentemente dos filtros ativos.

### 4.2. Prioridades

| Prioridade | Valor interno | Cor | Ordem |
| --- | --- | --- | ---: |
| Alta | high | Vermelho | 1 |
| Média | medium | Amarelo | 2 |
| Baixa | low | Azul | 3 |

As tarefas são automaticamente ordenadas por prioridade
dentro de cada coluna.

Em caso de empate, mantém-se a ordem relativa de criação.

### 4.3. Modelo de dados

As três versões utilizam uma estrutura de dados equivalente:

```javascript
{
    id: "identificador-unico",
    title: "Título da tarefa",
    description: "Descrição da tarefa",
    priority: "medium",
    status: "todo"
}
```

Os identificadores são gerados através de
`crypto.randomUUID()`.

## 5. Tecnologias utilizadas

### 5.1. Tecnologias gerais

- HTML5
- CSS3
- JavaScript
- TypeScript
- Local Storage
- JSON
- SVG
- Markdown
- Mermaid
- Git
- GitHub

### 5.2. Versão jQuery

- jQuery, distribuído localmente.
- Manipulação direta do DOM.
- Delegação de eventos.
- JavaScript e APIs nativas do navegador.
- Elemento HTML dialog.
- Pointer Events e Touch Events.
- Web Animations API.

### 5.3. Versão React

- React.
- Vite.
- JavaScript e JSX.
- Componentes reutilizáveis.
- Props.
- Hooks.
- useState.
- useEffect.
- useRef.
- Custom Hooks.
- Context API.
- ESLint.

### 5.4. Versão Angular

- Angular.
- Angular CLI.
- TypeScript.
- Componentes Standalone.
- Services.
- Signals.
- computed().
- Data Binding.
- Injeção de dependências.
- Diretivas reutilizáveis.
- Interfaces e tipos.
- Testes automatizados.

## 6. Arquitetura das três versões

Embora apresentem funcionalidades equivalentes, as três
versões utilizam abordagens arquiteturais diferentes.

| Aspecto | jQuery | React | Angular |
| --- | --- | --- | --- |
| Interface | HTML e DOM | Componentes JSX | Componentes Standalone |
| Estado | Variáveis JavaScript | useState | Signals |
| Atualização visual | Manipulação do DOM | Renderização declarativa | Data Binding e Signals |
| Comunicação | Eventos | Props e Context API | Inputs, Outputs e Services |
| Drag and Drop | Módulo JavaScript | Custom Hook | Diretiva |
| Notificações | Módulo JavaScript | Hook e Context API | Service |
| Persistência | Local Storage | Local Storage | Local Storage |
| Linguagem principal | JavaScript | JavaScript/JSX | TypeScript |

### 6.1. Arquitetura jQuery

A versão jQuery utiliza manipulação direta do DOM,
delegação de eventos e funções JavaScript.

As operações de gerenciamento de tarefas, filtros,
persistência e renderização estão centralizadas
no arquivo `script.js`.

O Drag and Drop e as notificações possuem arquivos
independentes para separar responsabilidades.

### 6.2. Arquitetura React

A versão React utiliza componentes reutilizáveis,
renderização declarativa e gerenciamento de estado.

O estado das tarefas é gerenciado através de useState.

A comunicação entre os componentes é realizada
principalmente através de props.

Os recursos de Drag and Drop e notificações foram
organizados em Custom Hooks.

A Context API permite compartilhar notificações
entre os componentes que necessitam desse recurso.

As alterações das tarefas são guardadas no Local Storage
antes da atualização do estado da aplicação.

### 6.3. Arquitetura Angular

A versão Angular utiliza componentes Standalone,
Services, Signals e TypeScript.

O gerenciamento das tarefas e a persistência dos dados
estão centralizados no TaskService.

Os indicadores e resultados dos filtros utilizam
estado derivado através de computed().

O sistema de notificações é centralizado em um Service
e compartilhado através de injeção de dependências.

O Drag and Drop utiliza uma diretiva reutilizável.

Os modelos TypeScript definem os tipos de dados e os
retornos das operações, contribuindo para a organização
e segurança do código.

## 7. Estrutura do projeto

```text
ProjetoFinal-Tarefas/
│
├── docs/
│   └── fluxo-geral.md
│
├── versao-jquery/
│   ├── index.html
│   ├── style.css
│   ├── jquery-4.1.0.min.js
│   ├── messages.js
│   ├── notifications.js
│   ├── task-drag.js
│   └── script.js
│
├── versao-react/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── eslint.config.js
│
├── versao-angular/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   ├── data/
│   │   │   ├── directives/
│   │   │   ├── models/
│   │   │   ├── services/
│   │   │   ├── testing/
│   │   │   ├── app.ts
│   │   │   ├── app.html
│   │   │   ├── app.css
│   │   │   └── app.config.ts
│   │   ├── index.html
│   │   ├── main.ts
│   │   └── styles.css
│   ├── angular.json
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
└── README.md
```

A estrutura apresenta os principais arquivos e diretórios.

Arquivos adicionais de configuração e testes fazem parte
das respectivas versões.

As dependências são instaladas separadamente nas versões
React e Angular.

## 8. Instruções de instalação e execução

### 8.1. Requisitos gerais

- Navegador moderno.
- Editor de código, como Visual Studio Code.
- Node.js e npm compatíveis com as dependências do projeto,
  para as versões React e Angular.
- Extensão Live Server para execução da versão jQuery,
  ou outro servidor HTTP local.

Abra a pasta principal `ProjetoFinal-Tarefas` no editor.

### 8.2. Executar a versão jQuery

Não é necessário instalar dependências através do npm.

1. Abra a pasta `versao-jquery`.
2. Abra o arquivo `index.html`.
3. Clique com o botão direito sobre o arquivo.
4. Selecione **Open with Live Server**.

Endereço utilizado durante o desenvolvimento:

```text
http://127.0.0.1:5500/versao-jquery/index.html
```

O endereço pode variar conforme a configuração
do servidor local.

A biblioteca jQuery e os demais scripts são distribuídos
localmente.

### 8.3. Executar a versão React

No terminal, a partir da pasta principal:

```bash
cd versao-react
npm ci
npm run dev
```

Endereço padrão:

```text
http://localhost:5173
```

#### Verificação do código

```bash
npm run lint
```

#### Build de produção

```bash
npm run build
```

#### Executar a versão de produção

```bash
npm run preview
```

Endereço utilizado no preview:

```text
http://localhost:4173
```

Os arquivos compilados são gerados na pasta `dist`.

### 8.4. Executar a versão Angular

Abra outro terminal na pasta principal:

```bash
cd versao-angular
npm ci
npx ng serve
```

Endereço padrão:

```text
http://localhost:4200
```

#### Executar os testes automatizados

```bash
npx ng test --watch=false
```

#### Build de produção

```bash
npx ng build --configuration production
```

#### Executar a versão compilada

```bash
npx http-server dist/versao-angular/browser -p 8080 -c-1
```

Caso necessário, o npm solicitará autorização para
disponibilizar temporariamente o http-server.

Endereço utilizado durante a validação de produção:

```text
http://localhost:8080
```

### 8.5. Observações sobre a execução

- Cada versão pode ser executada independentemente.
- As portas podem variar conforme a disponibilidade.
- Mantenha os respectivos servidores ativos durante
  a utilização das aplicações.
- Utilize localhost ou 127.0.0.1 para execução local.
- Evite depender da abertura direta pelo protocolo file://.
- Não é necessário configurar backend ou banco de dados.
- A instalação inicial das dependências React e Angular
  normalmente requer conexão com a internet.

## 9. Persistência e proteção dos dados

As tarefas e preferências são armazenadas no navegador
através do Local Storage.

Cada tecnologia utiliza suas próprias chaves de armazenamento.

| Versão | Chave das tarefas |
| --- | --- |
| jQuery | taskflow-pro-jquery-tasks |
| React | taskflow-pro-react-tasks |
| Angular | taskflow-pro-angular-tasks |

As preferências utilizam chaves independentes:

- taskflow-pro-jquery-notification-mode
- taskflow-pro-react-notification-mode
- taskflow-pro-angular-notification-mode

Os dados são associados à origem, ao navegador
e ao perfil do usuário.

Consequentemente:

- As três versões não compartilham tarefas.
- Os dados não são sincronizados entre dispositivos.
- Diferentes portas podem apresentar conjuntos de dados
  independentes.
- Limpar os dados do navegador pode eliminar as tarefas
  e preferências.
- As tarefas armazenadas não são incluídas automaticamente
  no arquivo ZIP do projeto.

### 9.1. Tratamento de erros

As três versões possuem tratamento de exceções
nas operações de armazenamento.

A gravação dos dados é realizada antes da confirmação
da alteração na interface.

Caso ocorra uma falha de gravação:

- A operação não é confirmada.
- O estado anterior das tarefas é preservado.
- Uma notificação de erro é apresentada.
- O formulário permanece disponível quando aplicável.
- O usuário pode tentar novamente.

O tratamento de falhas de leitura também está implementado,
impedindo que novos dados substituam inadvertidamente
dados que não puderam ser recuperados.

## 10. Identidade visual

O TaskFlow Pro utiliza uma interface escura com dourado
como cor principal.

A identidade visual foi compartilhada entre as três
versões para garantir consistência.

### 10.1. Paleta de cores

| Cor | Código | Aplicação |
| --- | --- | --- |
| Fundo escuro | #101114 | Fundo da aplicação |
| Superfície | #1C1E23 | Painéis e modais |
| Dourado | #FACC15 | Identidade, prioridade média e progresso |
| Azul | #60A5FA | Por Fazer, prioridade baixa e informações |
| Verde | #4ADE80 | Concluídas e confirmações positivas |
| Vermelho | #F87171 | Prioridade alta, exclusão e erros |
| Branco | #F4F4F5 | Texto principal e total de tarefas |

### 10.2. Responsividade

A interface adapta-se a diferentes larguras de tela.

No desktop, as tarefas são organizadas em três colunas
Kanban e os indicadores são apresentados horizontalmente.

Em telas menores:

- Os indicadores são organizados em duas colunas.
- O quadro Kanban passa para uma organização vertical.
- Os filtros e botões adaptam-se ao espaço disponível.
- Os modais ajustam suas dimensões.
- As notificações são posicionadas na região inferior central.
- A data e o relógio são ocultados em telas pequenas.

### 10.3. Acessibilidade

Foram aplicados recursos para melhorar a acessibilidade:

- Rótulos textuais associados às cores.
- Elementos HTML semânticos.
- Identificação acessível dos controles.
- Navegação através do teclado.
- Indicadores visuais de foco.
- Uso de aria-label e aria-live quando aplicável.
- Modais nativos.
- Alternativa ao Drag and Drop através do botão Mover.
- Respeito à preferência de movimento reduzido.

Esses recursos não representam uma certificação formal
de conformidade com normas de acessibilidade.

## 11. Planejamento e fluxograma

O planejamento inicial foi realizado através de um
wireframe desenhado em papel A3, contemplando:

- Arquitetura do projeto.
- Identidade visual.
- Layout do Dashboard.
- Organização das tarefas.
- Formulários e modais.
- Interações dos cartões.
- Navegação e ações do usuário.

O fluxograma digital representa o comportamento
funcional compartilhado pelas três versões.

[Consultar fluxograma geral da aplicação](docs/fluxo-geral.md)

O diagrama foi desenvolvido utilizando Mermaid.

## 12. Controle de qualidade

O desenvolvimento foi acompanhado por testes incrementais,
correções e validações funcionais.

A revisão comparativa final foi realizada em 13/12/2026.

### 12.1. Testes funcionais

| Funcionalidade | jQuery | React | Angular |
| --- | :---: | :---: | :---: |
| Criação de tarefas | OK | OK | OK |
| Edição de tarefas | OK | OK | OK |
| Exclusão de tarefas | OK | OK | OK |
| Confirmação de exclusão | OK | OK | OK |
| Visualização dos detalhes | OK | OK | OK |
| Movimentação por botão | OK | OK | OK |
| Drag and Drop desktop | OK | OK | OK |
| Drag and Drop simulado no mobile | OK | OK | OK |
| Pesquisa instantânea | OK | OK | OK |
| Filtros combinados | OK | OK | OK |
| Ordenação por prioridade | OK | OK | OK |
| Indicadores dinâmicos | OK | OK | OK |
| Persistência após atualização | OK | OK | OK |
| Notificações | OK | OK | OK |
| Celebração especial | OK | OK | OK |
| Preferências | OK | OK | OK |
| Equivalência visual | OK | OK | OK |
| Responsividade simulada | OK | OK | OK |
| Google Chrome | OK | OK | OK |
| Microsoft Edge | OK | OK | OK |
| Tratamento de falha de gravação | OK | OK | OK |

### 12.2. Validação React

- Verificação do código com ESLint concluída sem erros
  ou avisos apresentados.
- Build de produção concluído com sucesso.
- 36 módulos processados.
- Execução da versão compilada através do Vite Preview.
- Validação funcional da versão de produção.

### 12.3. Validação Angular

- Implementação de testes automatizados do TaskService.
- Atualização dos testes dos componentes.
- Configuração dos inputs obrigatórios nos testes.
- Criação de uma função reutilizável para simulação
  do elemento HTML dialog.
- Validação dos arquivos de testes.
- Build de produção concluído.
- Execução através de servidor HTTP local.
- Validação funcional da versão de produção.

Resultado da execução final dos testes automatizados,
em 13/12/2026:

| Indicador | Resultado |
| --- | ---: |
| Arquivos de testes aprovados | 18/18 |
| Testes automatizados aprovados | 28/28 |
| Testes com falha | 0 |

Os testes incluem verificações do gerenciamento de tarefas
e da inicialização de componentes e outros elementos
da aplicação.

### 12.4. Validação de armazenamento

Foram simuladas falhas de gravação no Local Storage
através das ferramentas de desenvolvimento do navegador.

As três versões apresentaram notificações de erro
durante as simulações.

Também foi verificado o retorno ao funcionamento normal
após a restauração do ambiente no Angular.

A verificação exaustiva da preservação dos dados em todos
os cenários de falha e a simulação de falhas de leitura
durante a inicialização não foram concluídas.

### 12.5. Validação comparativa

As três versões foram comparadas utilizando:

- A mesma resolução de tela.
- O mesmo nível de zoom.
- Sequências equivalentes de operações.
- Google Chrome.
- Microsoft Edge.
- Simulador mobile do Chrome.

A revisão confirmou a equivalência visual, funcional
e responsiva nos cenários avaliados.

## 13. Metodologia e versionamento

O desenvolvimento foi realizado de forma incremental,
seguindo as etapas:

1. Análise do enunciado.
2. Planejamento e wireframe.
3. Definição das funcionalidades.
4. Desenvolvimento da versão jQuery.
5. Desenvolvimento da versão React.
6. Desenvolvimento da versão Angular.
7. Padronização visual e funcional.
8. Testes e correções.
9. Revisão da documentação.
10. Preparação da entrega.

A versão jQuery foi utilizada como referência visual
e funcional para as versões React e Angular.

O projeto utiliza Git para controle de versão e
GitHub como plataforma de armazenamento do repositório.

As três versões foram organizadas em um único repositório.

Os commits são escritos em inglês, seguindo uma
convenção baseada em Conventional Commits.

Exemplos:

- feat: implementação de funcionalidades.
- fix: correção de problemas.
- refactor: reorganização do código.
- style: alterações visuais.
- docs: atualização da documentação.
- test: implementação e atualização de testes.
- chore: manutenção e configuração.

O histórico de commits registra a evolução incremental
do projeto.

## 14. Limitações e melhorias futuras

O escopo funcional da atividade de avaliação está
implementado nas três versões.

As seguintes validações e melhorias poderão ser
realizadas posteriormente:

- Testes de Drag and Drop em dispositivos móveis físicos.
- Testes em outros navegadores, incluindo Firefox e Safari.
- Validação de diferentes níveis de zoom e resoluções.
- Auditoria formal de acessibilidade.
- Simulação de falhas de leitura do Local Storage
  durante a inicialização.
- Ampliação da cobertura de testes automatizados.
- Revisão e consolidação de regras CSS duplicadas.

A aplicação foi desenvolvida para armazenamento local
e não possui autenticação, sincronização entre dispositivos
ou persistência em servidor.

Esses recursos não fazem parte do escopo atual.

## 15. Estado do projeto

| Versão | Situação |
| --- | --- |
| jQuery | Implementada e validada |
| React | Implementada e validada |
| Angular | Implementada e validada |

- Produto: TaskFlow Pro.
- Versão: 1.0.
- Conclusão da implementação e revisão comparativa:
  13/12/2026.
- Finalidade: atividade de avaliação da Master D.

## 16. Autor

**Samyr de Andrade Benício da Silva**

Estudante de Full Stack Web Development — Master D.

---

**TaskFlow Pro 1.0**

*Organize. Priorize. Realize.*