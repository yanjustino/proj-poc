---
sidebar_position: 3
title: Evoluir um sistema existente
description: Como o Senpai trata a mudança num sistema que já está no ar. Quem responde o quê, as seis etapas, o que o agente faz em cada uma e o que chega ao backlog.
---

import {TresVozes, FluxoEvolucao} from '@site/src/components/Evolucao';

# Evoluir um sistema existente

Num sistema que já está no ar, o difícil não é desenhar o que vem. O difícil é saber o que a mudança toca no que já existe e o que precisa continuar funcionando. Um projeto **Evoluir um sistema existente** começa pelo código: o desenho e o backlog saem do sistema de hoje mais a mudança.

Esta página explica o fluxo de ponta a ponta: o que o agente faz em cada etapa, o que você confere e o que chega às features. Os botões de cada tela estão na página da aba [Evolução](../funcionalidades/evolucao.md).

## Quando escolher este caminho

- **Evoluir um sistema existente.** Há código no ar, e a mudança precisa respeitar o que ele faz hoje. Exemplos: uma regra nova, uma integração trocada, um fluxo que muda de dono.
- **Criar algo novo.** O sistema ainda não existe, ou o código atual não importa para o desenho. Veja os [primeiros passos](primeiros-passos.md).

O tipo é escolhido na criação do projeto e não muda depois.

## Quem responde o quê

Numa evolução, cada pergunta tem um dono.

<TresVozes />

Todas as etapas seguem essa divisão. O agente não adivinha o que o código faz: ele cita o trecho. Também não inventa mudança: ela precisa estar num documento. Quando o código e um documento discordam, o agente não escolhe: ele registra os dois valores, e a diferença vira uma pergunta para você.

## O caminho, em seis etapas

<FluxoEvolucao />

Cada etapa usa o que a anterior produziu. Uma etapa feita mostra ✓, e voltar é sempre possível. Se algo antes dela muda, ela volta a pedir atenção. Veja [Quando algo muda no meio do caminho](#quando-algo-muda).

## Antes de começar

### O código

Na criação, o projeto pede ao menos um repositório do sistema atual. Pode ser uma pasta desta máquina ou um link https ou SSH.

| | Pasta local | Link |
| --- | --- | --- |
| **No mapa do impacto** | O agente lê a pasta. | O repositório é clonado numa pasta temporária, apagada quando o mapa termina. |
| **No chat** | O chat lê o código e cita arquivo:linha. | O chat não lê o código. |

Prefira a pasta, se ela existe na máquina. Só os arquivos versionados entram, e segredos não são copiados. Um repositório privado usa o acesso do git desta máquina: não cole tokens no link.

O caminho dos repositórios fica só nesta máquina. O projeto guarda apenas os nomes. Se você abrir o projeto em outro computador, o quadro **Onde está o código** pede a pasta ou o link de novo.

### Os documentos da mudança

O agente só lista como mudança o que um documento pede ou decide. Por isso, a qualidade da lista depende do que você traz.

| Traga | Para quê |
| --- | --- |
| O pedido da área, o chamado, a proposta | Dizem o que muda. |
| Atas e e-mails com decisões | Fecham o que estava em aberto. A decisão mais recente vale. |
| Diretrizes técnicas, normas, contratos | Dizem as restrições da mudança. |
| Um manual ou uma especificação antiga | Descrevem o sistema de hoje. Não geram mudança, mas ajudam a conferir o código. |

Não há documento? Use **Descrever conversando**: o agente pergunta e o resumo da conversa vira a descrição da mudança. Um texto que só dá contexto, sem pedir nada, pode entrar como **Só referência**: fica para o chat consultar e não entra na lista. Veja [Chat e Ideias](../funcionalidades/chat-e-ideias.md#enviar-para-documentos).

### O agente

Configure um [agente de IA](../configuracao/agentes.md). A leitura do código, a lista, o mapa, as perguntas, o desenho e as features consomem tokens do seu agente.

## Etapa por etapa

### 1. O retrato do sistema {#o-retrato}

**O que o agente faz.** Assim que o projeto é criado, o agente de código começa a ler os repositórios, em segundo plano. Essa leitura é a **análise profunda**: ele navega pelo código e cita arquivo:linha. O resultado é o retrato do sistema de hoje, em seções.

**O que você faz.** Você responde **É este o sistema que está no ar?** Abra cada seção. Se algo estiver errado ou faltando, use **Tem algo errado aqui** e escreva o que está errado.

**Para onde vai o seu aviso.** Ele segue com o agente para o mapa do impacto, com uma instrução: o seu aviso vale mais que a análise, e o agente confere no código.

Enquanto o agente lê, você já pode trazer os documentos. As duas coisas correm ao mesmo tempo.

### 2. A lista do que muda {#a-lista}

**O que o agente faz.** Ele lê só os documentos, sem olhar o código, e monta a lista do que muda. Ele segue estas regras:

- uma mudança por item;
- só entra o que um documento pede ou decide;
- quando dois documentos se contradizem, vale a decisão mais recente;
- o que um documento deixa em aberto continua em aberto;
- um documento que descreve o sistema de hoje, como um manual, não gera mudança.

Além da lista, a tela mostra **Como cada documento foi usado** e **O que fica como está**.

**O que você faz.** Você responde **É esta a mudança?** Retire o que não é mudança, traga de volta o que retirou por engano e acrescente o que faltou. A lista decide o que o agente vai procurar no código na etapa seguinte. Uma mudança que ficou de fora aqui não entra no mapa.

**Documento antigo.** Para cada documento que descreve o sistema de hoje, a tela pergunta o que vale quando ele e o código não baterem:

| Opção | O que acontece com cada diferença |
| --- | --- |
| **Perguntar caso a caso** | Vira uma pergunta para você na etapa 4. É o padrão. |
| **Vale o código** | Fica registrada, mas sem pergunta. O sistema de hoje é o que o código faz. |
| **Vale o documento, e a diferença entra na mudança** | Passa a fazer parte da mudança, sem pergunta. |

:::caution Documento ilegível ou grande demais

Um PDF só com imagens precisa passar por OCR antes. Se um documento for grande demais, o final fica de fora, e a tela avisa. Se o pedido estiver no final, traga essa parte num arquivo separado.

:::

### 3. O mapa do impacto {#o-mapa}

**O que o agente faz.** O agente de código volta ao repositório, só para leitura, com a lista conferida na mão. Para cada mudança, ele:

1. encontra onde ela acontece hoje;
2. segue as chamadas, da tela até o banco;
3. anota o que mais depende daquilo e o que precisa continuar funcionando.

No mapa, o código diz como o sistema é hoje. Toda afirmação cita arquivo:linha, e o que é dedução vem marcado como *(inferido)*. Quando o código e um documento discordam, o mapa registra os dois valores e não decide. Segredos do código não são copiados.

Cada mudança vira um bloco, com **Hoje, no código**, **Passa a ser**, **Também é afetado** e **Cuidado**. Um bloco final reúne as **Regras de hoje que a mudança não pode quebrar**.

**O que você faz.** Você responde **O mapa acertou?**, bloco a bloco. Clique numa citação arquivo:linha para ver o trecho do código. Se um fato estiver errado, use **Corrigir**. Se faltou uma regra de hoje, use **Acrescentar**. Depois, clique em **Confere**.

:::tip É aqui que o seu tempo vale mais

O mapa conferido é o que as features usam como "como funciona hoje". Uma regra errada no mapa vira uma regra errada na história. A sua correção segue até as features, marcada como corrigida pela pessoa, e vale mais que o que o agente escreveu.

:::

### 4. As decisões {#as-decisoes}

**O que o agente faz.** O mapa deixa divergências e perguntas. O agente separa cada uma em três tipos, para você decidir só o que precisa de você:

| Tipo | Quando | O que você vê |
| --- | --- | --- |
| Já respondida | Um documento responde. | A resposta, o documento e a frase dele que responde. O Senpai confere se a frase está mesmo no documento. |
| Para decidir | Nenhum documento responde, e a resposta muda uma regra de negócio: o que é permitido ou cobrado, quem pode fazer o quê, um prazo, o que se guarda, uma integração. | De duas a quatro opções, cada uma com a sua consequência. *Manter como é hoje* aparece quando é possível. O agente não recomenda nenhuma. |
| Pode esperar | A regra está clara e falta um detalhe que a equipe resolve ao desenvolver: campos, textos de tela, nomes, migração. | Fica numa seção recolhida. |

Um documento que diz que o ponto foi adiado, ou que ficou em aberto, não conta como resposta: o ponto continua para decidir. Se o mapa encontrar um comportamento de hoje que parece defeito, e a mudança encosta nele, você recebe a pergunta: corrigir nesta evolução ou manter como está?

**O que você faz.** Em **O que só você pode decidir**, escolha uma opção para cada pergunta, ou use as duas respostas que a tela sempre oferece:

- **Outra resposta**: escreva a sua.
- **Ainda não sei**: o ponto continua em aberto. Ele chega às features como dúvida, nunca como critério de aceite.

Depois, clique em **Levar ao desenho**. Dá para seguir com perguntas em aberto, pelo botão **Levar ao desenho com N em aberto**. As decisões viram o documento *Decisões da evolução*, processado como a última fonte do projeto.

### 5. O desenho {#o-desenho}

**O que o Senpai faz.** As fontes entram no [hub C4](../funcionalidades/arquitetura.md): o código, os documentos e, por último, as decisões. Cada fonte tem um **Escopo**: **AS-IS · sistema atual** ou **TO-BE · mudança**. Veja [Escopo, numa evolução](../funcionalidades/documentos.md#escopo-numa-evolução). Na aba **Arquitetura**, a alternância **AS-IS / TO-BE** mostra o sistema de hoje e o sistema depois da mudança.

**O que você faz.** A etapa mostra **O que muda em cima do que já existe**, com os selos **novo**, **muda** e **sai**. Abra a arquitetura, os requisitos ou o modelo de dados para ver o detalhe. Quando estiver certo, clique em **Desenho pronto, gerar as features**.

:::info A trava do backlog

Numa evolução, o backlog só sai depois que existe o mapa do impacto e as suas decisões chegaram ao desenho. Antes disso, as features iam nascer só do sistema de hoje. Veja [A trava do backlog](../funcionalidades/evolucao.md#a-trava-do-backlog).

:::

### 6. As features e o handoff {#as-features}

**O que o agente faz.** As features recebem o mapa conferido, com as suas correções. Ele vale para o presente, e os requisitos valem para o futuro. Ao detalhar cada feature, o agente segue estas regras:

- **Uma regra que muda** aparece com os dois lados, *"Hoje …; passa a …"*, e o caminho do código.
- **Uma regra de hoje que a feature toca, mas não muda,** também aparece, começando por *"Hoje"*. Assim a equipe sabe o que não pode quebrar.
- **O que já existe não vira trabalho.** Nenhuma história constrói, troca ou corrige o que nenhum requisito nem decisão pede para mudar.
- **Uma decisão sua vale como requisito.**
- **Um ponto sem decisão** vai para as **Questões abertas** da feature. Os critérios de aceite são escritos para valer com qualquer resposta.

**O que você faz.** Na aba [Features](../funcionalidades/backlog.md), aprove as features, acompanhe as histórias e exporte o [pacote de handoff](../funcionalidades/handoff.md).

**O que o handoff leva de diferente.** Nas especificações, cada regra de negócio vem marcada como **[já existe]**, **[modificado]** ou **[removido]**. O arquivo `docs/arquitetura.md` ganha a tabela **Delta arquitetural (AS-IS → TO-BE)**: os elementos e as relações novos, modificados e removidos, com o que eram antes.

## Quando algo muda no meio do caminho {#quando-algo-muda}

Os documentos podem chegar aos poucos, e você pode corrigir o retrato depois de ver o mapa. O Senpai acompanha:

| O que mudou | O que fica para trás | O que a tela oferece |
| --- | --- | --- |
| Um documento novo ou alterado | A lista e o mapa | **Ler de novo**, e depois **Refazer o mapa** |
| A lista do que muda | O mapa | **Refazer o mapa** |
| Um aviso seu sobre o retrato | Só o mapa | **Refazer o mapa** |

Nada do que você fez se perde. O que você retirou ou acrescentou na lista continua valendo depois de ler de novo. As correções e as decisões continuam valendo no mapa novo.

## O chat acompanha a evolução

O chat de **Ideias** e o modo **Conversa** do Chat, no Dot e no painel lateral, sabem em que etapa a evolução está. Eles recebem as mudanças confirmadas, as suas correções, o mapa e o que falta decidir. Também leem, só para leitura, o código dos repositórios que vieram de uma pasta, e citam arquivo:linha.

Use o chat para perguntar sobre o sistema antes de decidir. Por exemplo: *onde o desconto é calculado hoje?* ou *o que quebra se o prazo mudar?* Veja [Chat e Ideias](../funcionalidades/chat-e-ideias.md).

## O que o Senpai não faz numa evolução

- **Não altera o seu código.** O agente lê os repositórios só para leitura.
- **Não decide por você.** As opções vêm sem recomendação, e um ponto sem resposta continua em aberto.
- **Não inventa mudança.** O que nenhum documento pede não entra na lista.
- **Não copia segredos.** Só arquivos versionados entram, e o mapa não copia segredos do código.

## Quanto tempo leva

Numa medição com uma loja virtual:

- a leitura do código levou cerca de 4 minutos;
- a entrada dos documentos no desenho levou de 51 a 55 minutos, e roda enquanto você confere;
- depois da última resposta, o desenho e as features levaram de 15 a 21 minutos.

O tempo varia com o tamanho do sistema, com os documentos e com o agente.

## Dicas

- **Traga a decisão por escrito.** Uma ata que decide vale mais que uma conversa de corredor: o que nenhum documento fecha volta para você como pergunta.
- **Leia a lista antes do mapa.** O mapa só procura o que está na lista.
- **Confira o mapa com calma.** Ele é o "como funciona hoje" de todas as features.
- **"Ainda não sei" é melhor que um chute.** A dúvida chega às features como pergunta, e o critério de aceite não fica preso a ela.
- **Prefira a pasta local.** Com ela, o chat também lê o código.
