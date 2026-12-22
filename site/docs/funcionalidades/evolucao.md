---
sidebar_position: 10
title: Evolução
description: O caminho para evoluir um sistema que já existe, em seis etapas, do retrato do código às features.
---

# Evolução

A aba **Evolução** é o caminho para mudar um sistema que já está no ar. O agente lê o código e mostra como o sistema funciona hoje. Os documentos trazem a mudança. Você confere o impacto, com o trecho do código de cada regra, e responde o que nenhum documento respondeu. Só então o desenho é atualizado e as features são geradas.

:::info Só em projetos de evolução

A aba existe em projetos criados como **Evoluir um sistema existente**. Projetos **Criar algo novo** seguem o caminho de sempre e não mudaram na 0.3.7. Veja [Projetos](projetos.md#os-dois-pontos-de-partida).

:::

:::tip Para entender o fluxo

Esta página descreve as telas e os botões de cada etapa. O que o agente faz por trás de cada uma, e o que chega às features, está em [Evoluir um sistema existente](../comecar/evoluir-um-sistema.md).

:::

## As seis etapas

| Etapa | O que você faz | O que sai |
| --- | --- | --- |
| **1 O sistema** | Confere o retrato do código | O sistema de hoje (AS-IS) |
| **2 A mudança** | Traz os documentos e confere a lista | A lista do que muda |
| **3 O impacto** | Confere o mapa, bloco a bloco | O mapa do impacto, com arquivo:linha |
| **4 As decisões** | Responde o que só você sabe | As decisões da evolução |
| **5 O desenho** | Revê o que muda no desenho | O desenho TO-BE |
| **6 As features** | Gera e aprova o backlog | As features, na aba Features |

Uma etapa feita mostra ✓. Para avançar, a etapa precisa do que a anterior produziu. Voltar é sempre possível. O **Próximo passo** da Visão geral acompanha a etapa e leva até ela com **Abrir a evolução**.

## 1. O sistema

Ao criar o projeto, o agente já começa a ler o código. Enquanto ele lê, a tela diz **O agente está lendo o código** e sugere **Trazer os documentos**. Se a leitura não começou, use **Ler o código agora**. Se a máquina não encontra o repositório, o quadro **Onde está o código** pede o link ou a pasta.

Com a leitura pronta, a tela pergunta **É este o sistema que está no ar?**

1. Abra cada seção do retrato.
2. Se algo estiver errado, clique em **Tem algo errado aqui**, escreva em *O que está errado ou faltando?* e clique em **Guardar**. A seção ganha o selo *você avisou*.
3. Clique em **Está certo, ver a mudança**.

## 2. A mudança

Traga os documentos que descrevem a mudança: pedido, diretrizes, atas. Um manual antigo também serve.

- **Adicionar arquivos…**
- **Escrever ou colar texto…**
- **Descrever conversando**: abre em Ideias a conversa *Descrever a mudança*, com o pedido já escrito. O resumo dela vira a descrição da mudança.

Depois clique em **Ler os documentos**. A tela pergunta **É esta a mudança?**:

- cada mudança encontrada, com **Retirar** ou **Trazer de volta**;
- *Faltou alguma mudança?*, com **Acrescentar**;
- **Como cada documento foi usado**;
- **O que fica como está**.

Para um documento antigo, a tela pergunta o que vale quando ele e o código não batem: **Perguntar caso a caso**, **Vale o código** ou **Vale o documento, e a diferença entra na mudança**.

Clique em **É isso, ver o impacto**. Se os documentos mudarem depois, a tela avisa e oferece **Ler de novo**.

:::tip Referência não é mudança

Um texto que só dá contexto pode entrar como **Só referência**. Ele fica em Documentos para o chat consultar, fora da lista do que muda. Veja [Enviar para Documentos](chat-e-ideias.md#enviar-para-documentos).

:::

## 3. O impacto

A tela pergunta **O que a mudança toca?**. Clique em **Mapear o impacto**. Isso consome tokens do seu agente.

O mapa responde **O mapa acertou?**, bloco a bloco. Cada bloco mostra:

- **Hoje, no código** e as regras de hoje que a mudança não pode quebrar;
- **Passa a ser**, **Também é afetado** e **Cuidado**;
- citações arquivo:linha. Clique numa para ver o trecho do código.

Em cada bloco:

1. Se um fato estiver errado, clique em **Corrigir** e escreva *Como funciona hoje?*. Ele ganha o selo *sua correção*.
2. Se faltou uma regra, use *Faltou alguma regra de hoje?* e **Acrescentar**.
3. Clique em **Confere**.

O rodapé conta *X de Y blocos conferidos*. Clique em **Seguir para as decisões**. Dá para seguir sem conferir tudo, com **Seguir com N sem conferir**. Se a lista ou o código mudarem, a tela avisa **O mapa ficou para trás** e oferece **Refazer o mapa**.

## 4. As decisões

A tela **O que só você pode decidir** traz as perguntas que nenhum documento respondeu. Cada uma tem as opções sugeridas pelo agente e mais duas:

- **Ainda não sei**: continua como dúvida nas features, e não vira critério de aceite.
- **Outra resposta**: escreva a sua.

Seções recolhidas mostram as perguntas que os documentos já respondem, as que podem esperar e as suas decisões de antes do mapa.

Clique em **Levar ao desenho**, ou em **Levar ao desenho com N em aberto**. As decisões viram o documento *Decisões da evolução*, processado como a última fonte.

## 5. O desenho

A tela **O que muda em cima do que já existe** agrupa as mudanças em **Partes do sistema**, **Requisitos**, **Regras, dados e integrações**, **Qualidade e restrições** e **Modelo de dados**. Cada item tem o selo **novo**, **muda** ou **sai**.

Os links **Abrir a arquitetura**, **Abrir os requisitos** e **Abrir o modelo de dados** levam ao detalhe. Avisos possíveis:

- *As suas decisões ainda não chegaram ao desenho.*
- *O desenho está sendo atualizado.*
- *N documentos ainda não entraram no desenho*, com **Processar agora**.
- *N documentos falharam ao ser processados*, com **Ver documentos**.

Quando estiver tudo certo, clique em **Desenho pronto, gerar as features**. Depois, o botão vira **Ver as features**.

## 6. As features

A última etapa leva à aba [Features](backlog.md), onde você aprova as features, acompanha as histórias e exporta o handoff.

## A trava do backlog

Novo na 0.3.7. Numa evolução, o backlog só sai depois que a mudança chega ao desenho. Até lá, a aba **Features** diz **Ainda não pode virar backlog** e mostra o item **Evolução**, o botão **Desenho pronto → Gerar backlog** da Arquitetura fica desligado e o Dot mostra a mesma pendência. O item explica o que falta:

> O que vai mudar ainda não chegou ao desenho: o que existe hoje é só o sistema atual. Siga a aba **Evolução** — a mudança, o impacto e as decisões — antes de gerar o backlog.

Ou, depois do mapa:

> As suas decisões ainda não chegaram ao desenho. Leve-as ao desenho na aba **Evolução**, etapa As decisões.

O botão **Abrir a Evolução** leva até a etapa que falta. A pendência some quando existe o mapa do impacto e as decisões foram levadas ao desenho.

:::note Projetos de versões anteriores

Um projeto cujo desenho já tinha sido marcado como pronto antes da 0.3.7 continua pronto: a trava age quando se marca o desenho. Projetos de evolução criados antes da 0.3.5 continuam no fluxo antigo, sem a aba Evolução.

:::

## Quanto tempo leva

Depende do tamanho do sistema, dos documentos e do agente. Veja a medição em [Evoluir um sistema existente](../comecar/evoluir-um-sistema.md#quanto-tempo-leva).
