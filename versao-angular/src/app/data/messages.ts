import { MotivationalMessages } from '../models/notification';

const taskMessages: MotivationalMessages = {

    // MODO PROFISSIONAL

    professional: {

        created: [
            "Grandes resultados começam com pequenos passos.",
            "Mais um objetivo definido. Mantenha o foco!",
            "Planejar é o primeiro passo para realizar.",
            "Transforme seus planos em conquistas.",
            "Organização é o início da produtividade.",
            "Cada objetivo merece um plano.",
            "O progresso começa com uma decisão.",
            "Construa seus resultados um passo de cada vez.",
            "Definir prioridades é investir no seu tempo.",
            "Mais uma oportunidade para evoluir."
        ],

        edited: [
            "Adaptar o planejamento também é evoluir.",
            "Grandes resultados exigem ajustes.",
            "Reorganizar é parte do progresso.",
            "Flexibilidade também é produtividade.",
            "Pequenos ajustes fazem grandes diferenças.",
            "Continue aperfeiçoando seus objetivos.",
            "O planejamento evolui com você.",
            "Clareza facilita a realização.",
            "Reavaliar é uma decisão inteligente.",
            "Cada melhoria aproxima você do objetivo."
        ],

        deleted: [
            "Simplificar também faz parte da organização.",
            "Abra espaço para o que realmente importa.",
            "Priorizar é saber o que deixar para trás.",
            "Menos distrações, mais clareza.",
            "Seu tempo merece boas escolhas.",
            "Reorganize suas prioridades com confiança.",
            "Eliminar excessos também é produtividade.",
            "Concentre sua energia no essencial.",
            "Simplifique o caminho para seus objetivos.",
            "Escolhas conscientes fortalecem o planejamento."
        ],

        moved: [
            "Cada movimento representa uma decisão.",
            "Continue avançando no seu ritmo.",
            "Seu planejamento está evoluindo.",
            "A organização facilita o progresso.",
            "Mantenha a constância.",
            "Transforme intenção em ação.",
            "Cada etapa tem sua importância.",
            "Avance com propósito.",
            "Respeite o ritmo do seu processo.",
            "Continue construindo seus resultados."
        ],

        completed: [
            "Mais uma conquista. Continue avançando!",
            "Sua dedicação está gerando resultados.",
            "Um passo mais perto dos seus objetivos.",
            "Reconheça o valor do seu esforço.",
            "A constância transforma planos em resultados.",
            "Celebre também as pequenas conquistas.",
            "Seu compromisso fez a diferença.",
            "Mais um objetivo alcançado.",
            "O progresso é construído diariamente.",
            "Trabalho realizado. Siga com confiança!"
        ],

        allCompleted: [
            "Parabéns! Todos os seus objetivos foram alcançados.",
            "Reconheça suas conquistas. Você merece esse momento.",
            "Planejamento, dedicação e resultados. Excelente trabalho!",
            "Cada pequeno esforço contribuiu para esta grande conquista.",
            "Todos os compromissos concluídos. Desfrute dessa realização.",
            "Sua organização transformou objetivos em resultados.",
            "Missão cumprida. Valorize o caminho que percorreu.",
            "Você concluiu todas as suas tarefas. Permita-se descansar.",
            "A constância fez a diferença. Parabéns pelo resultado!",
            "Tudo concluído. Celebre suas conquistas antes do próximo desafio."
        ]
    },


    // MODO DIVERTIDO

    fun: {

        created: [
            "Mais uma missão desbloqueada!",
            "Uma nova missão entrou no inventário.",
            "O chefão final que se prepare!",
            "Uma tarefa selvagem apareceu!",
            "Seu futuro eu agradece pela organização.",
            "Nova missão aceita. Que comece a aventura!",
            "O pergaminho de missões foi atualizado.",
            "Hermione aprovaria esse planejamento.",
            "Mais um desafio para sua coleção.",
            "Produtividade carregando... missão adicionada!"
        ],

        edited: [
            "Plot twist! A tarefa ganhou uma nova versão.",
            "Atualização instalada com sucesso!",
            "Até os melhores planos recebem um patch.",
            "Nova estratégia desbloqueada!",
            "Essa tarefa passou por uma transformação.",
            "O roteiro mudou, mas a aventura continua.",
            "Recalculando a rota, capitão!",
            "Pequeno ajuste, grande estilo.",
            "A missão recebeu um upgrade.",
            "Nem todo plano precisa seguir o roteiro original."
        ],

        deleted: [
            "Essa tarefa foi de arrasta pra cima.",
            "Uma tarefa a menos. O universo agradece.",
            "Missão removida do inventário.",
            "Até o infinito e... tchau!",
            "Essa tarefa encontrou outro universo.",
            "O conselho decidiu: missão cancelada.",
            "Menos uma preocupação para carregar.",
            "A lista acaba de perder alguns gramas.",
            "Tarefa removida. Nenhum dragão foi ferido.",
            "Essa missão saiu pelos créditos finais."
        ],

        moved: [
            "O Post-it está migrando. A natureza é linda!",
            "Houston, temos uma movimentação!",
            "A tarefa mudou de endereço.",
            "Teletransporte realizado com sucesso!",
            "Uma pequena viagem pelo Kanban.",
            "Passaporte carimbado. Próxima coluna!",
            "A missão encontrou uma nova posição.",
            "Mudança realizada. Sem precisar de caminhão!",
            "O cartão decidiu explorar novos horizontes.",
            "Movimento estratégico. O tabuleiro agradece!"
        ],

        completed: [
            "Nem Hermione organizaria melhor essa agenda!",
            "Missão cumprida! Você ganhou 100 XP imaginários.",
            "Mais uma tarefa derrotada. Cadê o chefão?",
            "Você encontrou mais um pedaço de coração!",
            "Pode tocar a música da vitória!",
            "Conquista desbloqueada: produtividade!",
            "Até o Link faria uma pausa para comemorar.",
            "Uma tarefa concluída e nenhum feitiço necessário.",
            "O chefão caiu. Próxima aventura!",
            "Parabéns! Seu futuro eu está aplaudindo."
        ],

        allCompleted: [
            "Você zerou o TaskFlow! Cadê os créditos finais?",
            "Nem Hermione tem mais tarefas que você hoje. Absolutamente nenhuma!",
            "Todos os chefões derrotados. Pode salvar o jogo!",
            "Conquista lendária desbloqueada: Kanban zerado!",
            "Houston, temos zero tarefas pendentes!",
            "Até o Link pode descansar de salvar Hyrule. Sua vez!",
            "Produtividade nível 99. Nenhuma missão pendente!",
            "O último Post-it caiu. Que comece a comemoração!",
            "Todas as missões concluídas. Seu descanso foi desbloqueado!",
            "O universo está em equilíbrio. Você terminou tudo!"
        ]
    }

};

export default taskMessages;