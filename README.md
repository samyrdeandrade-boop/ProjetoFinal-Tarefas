
# TaskFlow Pro 1.0

> Organize. Priorize. Realize.

## 1. Descrição do projeto

O TaskFlow Pro é uma aplicação web de gerenciamento de tarefas destinada a freelancers e profissionais independentes.

O projeto é desenvolvido como atividade de avaliação do curso Full Stack Web Development da Master D.

A aplicação será implementada em três versões, mantendo aparência, funcionalidades e experiência de utilização equivalentes:

- jQuery
- React
- Angular

Os dados serão armazenados localmente no navegador através do Local Storage, sem necessidade de backend ou banco de dados.

## 2. Objetivos

- Aplicar os conhecimentos adquiridos durante a formação.
- Comparar diferentes tecnologias de desenvolvimento frontend.
- Desenvolver uma aplicação funcional, intuitiva e responsiva.
- Aplicar boas práticas de programação.
- Garantir qualidade, organização e clareza do código.
- Proporcionar uma experiência de utilização consistente.
- Utilizar documentação técnica e versionamento incremental.

## 3. Funcionalidades obrigatórias
> Durante o desenvolvimento, os itens marcados como concluídos nas seções 3 e 4 correspondem à versão jQuery. As versões React e Angular serão implementadas posteriormente.

- [x] Criar tarefas com título, descrição, prioridade e estado.
- [x] Editar tarefas.
- [x] Excluir tarefas.
- [x] Alterar o estado das tarefas.
- [x] Organizar tarefas em colunas Kanban.
- [x] Guardar automaticamente os dados no Local Storage.
- [x] Pesquisar e filtrar tarefas.
- [ ] Interface responsiva.

## 4. Funcionalidades adicionais planejadas

### 4.1. Dashboard

- [x] Indicador do total de tarefas.
- [x] Indicador de tarefas por fazer.
- [x] Indicador de tarefas em progresso.
- [x] Indicador de tarefas concluídas.
- [x] Indicadores interativos com filtros rápidos por estado.
- [x] Data e relógio em tempo real.
- [ ] Adaptação dos indicadores a diferentes dispositivos.

### 4.2. Pesquisa e filtros

- [x] Pesquisa instantânea.
- [x] Botão Pesquisar.
- [x] Suporte à tecla Enter.
- [x] Botão para limpar a pesquisa.
- [x] Filtro por prioridade.
- [x] Mensagem quando nenhuma tarefa for encontrada.
- [x] Pesquisa independente de acentos e letras maiúsculas.
- [x] Combinação simultânea dos filtros.
- [x] Indicador da quantidade de resultados encontrados.

### 4.3. Gerenciamento de tarefas

- [x] Modal reutilizável para criação e edição.
- [x] Visualização dos detalhes das tarefas.
- [x] Validação dos campos do formulário.
- [x] Botão para seleção direta do estado.
- [x] Atualização automática dos indicadores.
- [x] Descrição resumida nos cartões.
- [x] Acesso aos detalhes através do teclado.

### 4.4. Interações dos cartões

- [ ] Drag and Drop no desktop.
- [ ] Drag and Drop em dispositivos móveis.
- [ ] Efeito visual de elevação dos cartões.
- [ ] Efeito de Post-it durante o arraste.
- [ ] Destaque visual da coluna de destino.
- [ ] Efeito de encaixe suave entre colunas.
- [ ] Retorno à posição original em caso de movimento inválido.
- [x] Clique simples para visualizar os detalhes.
- [ ] Toque prolongado para ativar o arraste no mobile.
- [ ] Clique duplo para avançar ao próximo estado.
- [ ] Mensagem informativa ao tentar avançar uma tarefa concluída.

### 4.5. Toast Notifications

- [ ] Sistema reutilizável de notificações.
- [ ] Notificação de criação de tarefa.
- [ ] Notificação de edição de tarefa.
- [ ] Notificação de mudança de estado.
- [ ] Notificação de conclusão de tarefa.
- [ ] Notificação de exclusão de tarefa.
- [ ] Mensagens informativas e bem-humoradas.
- [ ] Ícones e cores de acordo com cada ação.
- [ ] Animações suaves de entrada e saída.
- [ ] Fechamento automático após quatro segundos.
- [ ] Fechamento manual.
- [ ] Barra indicadora do tempo restante.
- [ ] Posicionamento responsivo.

### 4.6. Preferências do usuário

- [ ] Modo divertido.
- [ ] Modo profissional.
- [ ] Modo Não Perturbe.
- [ ] Persistência das preferências no Local Storage.
- [ ] Apresentação de mensagens de erro importantes independentemente do modo selecionado.

## 5. Estados das tarefas

| Estado | Descrição |
| --- | --- |
| Por Fazer | Tarefas que ainda não foram iniciadas. |
| Em Progresso | Tarefas em desenvolvimento. |
| Concluída | Tarefas finalizadas. |

As tarefas serão organizadas em três colunas no formato Kanban.

O usuário poderá alterar o estado através do formulário de edição, do botão de movimentação, do Drag and Drop ou do clique duplo.

Uma tarefa concluída não avançará automaticamente para outro estado.

## 6. Níveis de prioridade

| Prioridade | Identificação visual |
| --- | --- |
| Alta | Vermelho |
| Média | Amarelo |
| Baixa | Azul |

As cores serão acompanhadas de identificação textual para facilitar a acessibilidade.

## 7. Tecnologias previstas

### 7.1. Tecnologias gerais

- HTML5
- CSS3
- JavaScript
- TypeScript
- Local Storage
- Markdown
- Mermaid
- Git
- GitHub

### 7.2. Versão jQuery

- jQuery
- Manipulação direta do DOM
- Eventos
- JavaScript
- Local Storage

### 7.3. Versão React

- React
- Vite
- JavaScript
- JSX
- Componentes reutilizáveis
- Hooks
- useState
- useEffect
- Local Storage

### 7.4. Versão Angular

- Angular
- Angular CLI
- TypeScript
- Componentes
- Services
- Data Binding
- Local Storage

As dependências adicionais serão documentadas conforme forem introduzidas no projeto.

## 8. Estrutura do projeto

    ProjetoFinal-Tarefas/
    ├── docs/
    │   └── fluxo-geral.md
    │
    ├── versao-jquery/
    │   ├── index.html
    │   ├── style.css
    │   └── script.js
    │
    ├── versao-react/
    │
    ├── versao-angular/
    │
    ├── .gitignore
    └── README.md

A estrutura será atualizada durante o desenvolvimento de cada versão.

## 9. Documentação e planejamento

O planejamento inicial do projeto foi realizado através de um wireframe desenhado em papel A3.

O rascunho contempla:

- Arquitetura do projeto.
- Layout do dashboard.
- Organização das tarefas.
- Formulário de criação e edição.
- Interações dos cartões.
- Navegação e ações do usuário.

A documentação técnica será complementada por fluxogramas digitais desenvolvidos com Mermaid.

### Fluxogramas

- [Fluxograma geral da aplicação](docs/fluxo-geral.md)

### Documentação adicional prevista

- Fluxograma de criação e edição.
- Fluxograma de exclusão.
- Fluxograma de mudança de estado.
- Fluxograma de pesquisa e filtros.
- Fluxograma de persistência dos dados.
- Fluxograma de notificações e preferências.
- Registro da evolução do wireframe até a implementação final.

## 10. Identidade visual

O TaskFlow Pro seguirá uma identidade visual moderna, utilizando uma combinação de tons escuros e dourados.

### Princípios de design

- Consistência visual.
- Hierarquia das informações.
- Interface intuitiva.
- Responsividade.
- Acessibilidade.
- Animações suaves.
- Feedback visual das ações do usuário.
- Clareza e simplicidade.

As três versões deverão apresentar aparência e experiência de utilização equivalentes.

## 11. Ordem de desenvolvimento

O projeto será desenvolvido na seguinte sequência:

1. Preparação do ambiente.
2. Desenvolvimento da versão jQuery.
3. Desenvolvimento da versão React.
4. Desenvolvimento da versão Angular.
5. Padronização visual e funcional.
6. Testes comparativos.
7. Revisão e documentação definitiva.
8. Preparação da entrega final.

A versão jQuery será utilizada como referência visual e funcional para as versões React e Angular.

## 12. Ordem de implementação das funcionalidades

Cada versão seguirá uma sequência comum de desenvolvimento:

1. Modelo de dados e arquitetura.
2. Estrutura HTML e layout principal.
3. Identidade visual e CSS.
4. Formulário de criação de tarefas.
5. Criação e apresentação das tarefas.
6. Edição e exclusão.
7. Mudança de estado e organização Kanban.
8. Persistência no Local Storage.
9. Pesquisa e filtros.
10. Indicadores, data e relógio.
11. Visualização dos detalhes.
12. Drag and Drop e efeito Post-it.
13. Interações de clique simples e duplo.
14. Toast Notifications.
15. Preferências e modo Não Perturbe.
16. Responsividade e acessibilidade.
17. Testes, documentação e revisão.

As funcionalidades obrigatórias terão prioridade sobre os refinamentos adicionais.

## 13. Metodologia de desenvolvimento

O desenvolvimento será realizado de forma incremental, seguindo as seguintes etapas:

1. Planejamento.
2. Definição da responsabilidade de cada elemento.
3. Implementação do código.
4. Testes funcionais.
5. Correção de problemas.
6. Atualização da documentação.
7. Registro das alterações através de commits.

Cada funcionalidade deverá ser testada antes de ser considerada concluída.

## 14. Versionamento

O projeto utilizará Git como sistema de controle de versão e GitHub como plataforma de armazenamento do repositório.

Será utilizado um único repositório para organizar as três versões da aplicação.

Os commits serão escritos em inglês, seguindo uma convenção de nomenclatura baseada em Conventional Commits.

### Exemplos

- chore: initialize project
- feat: implement task creation
- fix: resolve task validation issue
- style: improve responsive layout
- refactor: simplify task management
- docs: update project documentation
- test: validate application features

## 15. Progresso do projeto

### Preparação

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

### Desenvolvimento

- [ ] Versão jQuery.
- [ ] Versão React.
- [ ] Versão Angular.
- [ ] Padronização visual e funcional.

### Controle de qualidade

- [ ] Testes de criação de tarefas.
- [ ] Testes de edição e exclusão.
- [ ] Testes de mudança de estado.
- [ ] Testes de persistência dos dados.
- [ ] Testes de pesquisa e filtros.
- [ ] Testes de Drag and Drop.
- [ ] Testes de notificações.
- [ ] Testes das preferências do usuário.
- [ ] Testes de responsividade.
- [ ] Testes de acessibilidade.
- [ ] Testes de compatibilidade entre navegadores.
- [ ] Revisão e otimização do código.
- [ ] Validação dos builds das versões React e Angular.

### Entrega

- [ ] Documentação definitiva.
- [ ] Publicação no GitHub.
- [ ] Preparação do arquivo ZIP.
- [ ] Teste de execução a partir do arquivo ZIP.
- [ ] Entrega para avaliação.

## 16. Critérios de avaliação

| Critério | Peso |
| --- | ---: |
| Funcionalidades da versão jQuery | 15% |
| Funcionalidades da versão React | 15% |
| Funcionalidades da versão Angular | 15% |
| Qualidade e clareza do código | 20% |
| Interface e experiência do usuário | 15% |
| Organização e estrutura da entrega | 20% |
| Total | 100% |

## 17. Instruções de execução

As instruções de instalação e execução serão adicionadas conforme cada versão for desenvolvida.

### Versão jQuery

Em preparação.

### Versão React

Em preparação.

### Versão Angular

Em preparação.

## 18. Autor

**Samyr de Andrade Benício da Silva**

Estudante de Full Stack Web Development - Master D.

## 19. Estado do projeto

Em desenvolvimento.

- Produto: TaskFlow Pro
- Versão planejada: 1.0
- Fase atual: desenvolvimento da versão jQuery.
- Finalidade: atividade de avaliação e portfólio profissional

---

TaskFlow Pro — Organize. Priorize. Realize.
