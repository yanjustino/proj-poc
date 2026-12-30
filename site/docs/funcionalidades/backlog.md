---
sidebar_position: 7
title: Backlog (Features)
description: Gerar o backlog, aprovar features, acompanhar histórias e planos, a Definition of Ready e a reconciliação.
---

# Backlog (Features)

O backlog mora na aba **Features** da área de trabalho. No Dot, a mesma informação aparece na seção **Backlog** (tecla <kbd>5</kbd>). Features e histórias ganham critérios de aceite e um plano de implementação para cada uma.

## Antes do desenho pronto: o diagnóstico

Enquanto o desenho não está pronto, a aba Features mostra um diagnóstico do que falta e os botões **Gerar backlog** e **Ver a arquitetura**.

<Tela src="/img/telas/dot-backlog.webp" legenda="O diagnóstico no Dot: o que bloqueia a geração e o que é recomendado, cada um com o atalho para resolver." />

O veredito é um destes:

- **Ainda não pode virar backlog**: há itens que bloqueiam.
- **Aguarde o que está em andamento.**
- **Pode gerar o backlog**, *mas N itens deixariam o backlog melhor.*
- **Tudo pronto para gerar o backlog.**

Cada item tem uma etiqueta: **Bloqueia**, **Recomendado**, **Em andamento** ou **OK**.

| Bloqueia | Recomendado |
| --- | --- |
| Documentos não processados | Dúvidas em aberto (com **Avaliar dúvidas**) |
| | Base técnica com mudanças não aplicadas |
| Processamento interrompido | Conformidade do desenho C4 (com **Corrigir**) |
| Sugestões pendentes | DER não gerado ou desatualizado |
| Nome do sistema | Mapa de contextos não gerado ou desatualizado |
| Contêineres | Módulos não definidos |
| Repositório (AS-IS) | Requisitos sem visão dinâmica |
| Evolução | Visões dinâmicas desatualizadas; relações que faltam no desenho |
| Decisões arquiteturais | |

Cada linha tem o botão que resolve: **Revisar**, **Corrigir**, **Gerar mapa**, **Gerar visões**, **Abrir a Evolução** e outros.

:::tip Recomendações valem a pena

Sem mapa de contextos, o backlog não sabe em que módulo cada item mexe. Sem visão dinâmica, não sabe por quais contêineres o requisito passa.

:::

## Avaliar as dúvidas em aberto

Os documentos deixam perguntas sem resposta nos requisitos, nos atributos de qualidade, no desenho e no DER. No desenho, a pergunta é o próprio campo vazio: um contêiner sem tecnologia ou uma relação sem protocolo. A linha **Dúvidas em aberto** do diagnóstico conta quantas são e quantas você já avaliou. Ela é uma recomendação: o backlog pode ser gerado sem as respostas.

**Avaliar dúvidas** abre uma dúvida por vez. O cartão diz de que documento ela veio, onde está anotada e que itens cita. Cada dúvida tem três saídas:

| Saída | O que acontece |
| --- | --- |
| **Responder** | Você escreve a resposta como uma decisão. Na dúvida de sim ou não, os botões **Sim** e **Não** bastam, e o texto vira um complemento opcional. |
| **Seguir sem resposta** | O backlog nasce com a dúvida anotada na feature que ela afeta. Só é guardado com o impacto marcado. |
| **Não é uma dúvida** | A anotação sai do projeto e não vai para o backlog. |

As teclas **1**, **2** e **3** escolhem a saída; **S** e **N** respondem sim ou não.

- **Impacto de avançar sem a resposta:** baixo, médio, alto ou crítico. Pode ser marcado em qualquer dúvida e é obrigatório para seguir sem resposta.
- **Ver contexto** (tecla **C**): mostra por que o agente levantou a dúvida, o trecho do documento e o que o projeto já diz dos itens citados. Começa recolhido.

### Aplicar as respostas

**Aplicar respostas** junta as respostas num documento do projeto, chamado *Respostas às dúvidas* com a data, e o põe na fila. O processamento de sempre fecha as dúvidas e atualiza requisitos, atributos e desenho. O documento diz de onde cada pergunta veio.

Antes de aplicar, o agente procura **respostas que se contradizem**. Se encontrar, nada é aplicado ainda. Para cada contradição:

- **Mudar** volta à dúvida para você corrigir a resposta;
- **Não há contradição: valem juntas** mantém as duas.

Se a conferência falhar, você pode **Conferir de novo** ou **Aplicar sem conferir**.

Uma dúvida que continua aberta depois do processamento volta como **Respondida, mas não absorvida**, com o motivo quando ele é conhecido. Complete a resposta e aplique de novo, siga sem ela ou tire a dúvida da lista.

:::note Itens institucionais

Uma resposta que muda um item institucional ou obrigatório chega como sugestão pendente, igual à de qualquer documento.

:::

### Panorama

O botão **Panorama**, no diagnóstico, na avaliação e no cabeçalho do projeto, mostra em números como estão a descoberta e o refinamento:

- **Dúvidas em aberto depois de cada documento**, com quantas cada um abriu e fechou.
- **Onde as dúvidas estão:** requisitos, atributos, desenho ou DER.
- **Exposição por impacto:** o que custa avançar sem a resposta, como você marcou, e o estado de cada dúvida.
- **Refinamento:** as histórias por prontidão para o desenvolvimento.

## Gerar o backlog

Clique em **Desenho pronto → Gerar backlog** na aba Arquitetura ou em **Gerar backlog** na aba Features. Durante a geração, o painel do roteiro mostra todas as features planejadas e **N de T prontas**, cada uma como *pronta*, *detalhando*, *na fila* ou *grava no fim*.

Se a geração for interrompida, gere de novo: ela segue do roteiro gravado e não refaz os lotes que já estavam completos. O roteiro é refeito quando muda algo que ele leu, como os requisitos ou o desenho.

Se a conexão com o Codex cair, o painel avisa que está reconectando ou em que tentativa está.

### Enquanto o agente trabalha

A tela de geração mostra:

- **Seu pedido**, quando você pediu uma mudança.
- **Agora**: a etapa em curso.
- **O que o agente recebeu**: as partes do projeto que foram no pedido, como os requisitos e o desenho.
- **O tempo**: quanto já passou e, com duas ou mais gerações parecidas neste projeto, quanto elas levaram. Passar desse tempo não é um erro.

O raciocínio do agente não aparece.

## A lista de features

O cabeçalho resume o backlog: quantas histórias, quantas com plano e quantas prontas para entrega. Ali ficam o botão **Pacote de handoff** e a busca (*Buscar por código ou título — FT004, US002…*).

Os filtros seguem o funil: **Em revisão**, **Sem histórias**, **Sem plano**, **Bloqueadas**, **Prontas para entrega**, **Implementadas** e **Fora do backlog**. As features se agrupam em **Pendentes**, **Em aprovação**, **Aprovadas**, **Rejeitadas** e **Obsoletas**.

## Aprovar as features

As features chegam **pendentes**.

1. Abra cada feature e leia.
2. Clique em **Aprovar**, ou em **Rejeitar** com o motivo (*Por que esta feature não deve seguir?*). **Reabrir** desfaz.
3. Para várias de uma vez, use **Aprovar N**.

Aprovar uma feature gera as histórias dela e, para cada história, o plano. Também dá para disparar à mão: **Gerar histórias →**, **Gerar plano →** e **Atualizar**.

## Histórias e Definition of Ready

Cada história mostra um selo de prontidão. A conferência é feita pelo Senpai, sem IA.

| Selo | Significa |
| --- | --- |
| **pronta p/ dev** | Pode ir para o desenvolvimento. |
| **pronta, c/ ressalvas** | Pode ir, mas há lacunas, questões em aberto ou dependência de uma história que não está pronta. |
| **sem plano** | Falta o plano de implementação. |
| **bloqueada · N** | Há N bloqueios: sem plano, aviso de conformidade ou spike não concluído. |
| **implementada** | Já foi entregue. |

As dúvidas que os requisitos e os atributos deixaram sem resposta aparecem em **Questões abertas** da feature afetada. Uma decisão respondida com *Ainda não sei* numa evolução também chega como pergunta, e não como critério de aceite.

### Critérios de aceite e planos

Os critérios de aceite ficam na história e saem no `spec.md` do handoff, com os cenários em Gherkin. O plano traz componentes afetados, decisões aplicáveis, dados, fluxo principal, tratamento de erros, segurança, observabilidade, estratégia de testes, riscos e a lista de tarefas.

### Dependências

A linha mostra **depende de** com as histórias necessárias, e um ✓ quando a dependência já foi implementada. Um ciclo aparece como **⇄ ciclo**. O mapa das dependências se chama **Roteiro de entrega**.

## Mudar uma feature ou história

Features e histórias não têm formulário de edição. No painel de leitura:

- **Regerar** gera outra versão a partir do contexto atual, sem pedido de mudança.
- **Pedir mudança** abre o chat no modo Agente. Veja [Chat e Ideias](chat-e-ideias.md#modo-agente).

Numa história, **Anexar arquivo** guarda complementos que vão junto no handoff.

## Reconciliar o backlog

Quando a arquitetura muda depois do backlog, por exemplo com uma fonte nova, a aba mostra a faixa **A arquitetura mudou depois do backlog**, com o resumo do que mudou e quantas features isso toca.

1. Clique em **Reconciliar backlog**. O Senpai monta o **Plano de mudança do backlog**.
2. Revise os grupos: features novas, alteradas e obsoletas; histórias novas, alteradas e obsoletas; planos a refazer; retrabalhos de histórias já implementadas.
3. Desmarque o que não quiser. Se precisar, escreva um ajuste e clique em **Pedir ajuste no plano**.
4. Clique em **Aplicar N selecionados**, ou em **Descartar**.

Uma feature desatualizada também mostra o atalho **Reconciliar** na própria linha.

:::info Numa evolução, o backlog espera a mudança

Em projetos de evolução, a geração do backlog fica bloqueada até existir o mapa do impacto e as suas decisões chegarem ao desenho. Veja [Evolução](evolucao.md#a-trava-do-backlog).

:::
