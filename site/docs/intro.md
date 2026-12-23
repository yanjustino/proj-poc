---
slug: /intro
sidebar_position: 1
title: O que é o Senpai
description: O Senpai transforma documentos e repositórios em arquitetura C4, backlog e pacote de handoff.
---

# O que é o Senpai

O Senpai transforma documentos e repositórios em arquitetura C4 e em um backlog de histórias. A entrega é um pacote de handoff com especificações, critérios de aceite, contratos e planos de implementação.

É um aplicativo desktop para Windows, Mac e Linux. Ele mora no topo da tela. Recolhido, fica num ícone: na bandeja do Windows, perto do relógio, ou na barra de menus do Mac. No Linux, fica como uma pequena barra preta no centro do monitor. Esse é o **Dot**. Um clique e o projeto desce do topo da tela.

<Tela src="/img/telas/dot-visao-geral.webp" legenda="O Dot aberto na Visão geral: as quatro etapas do projeto e o próximo passo." />

## Da fonte ao handoff

Todo projeto passa pelas mesmas quatro etapas.

| Etapa | O que acontece |
| --- | --- |
| **1. Fontes** | PDFs, atas, links, transcrições e repositórios entram como contexto do projeto. |
| **2. Arquitetura** | As fontes alimentam o hub C4: diagramas, requisitos, atributos de qualidade, decisões de arquitetura (ADRs) e contratos. |
| **3. Backlog** | Features e histórias ganham critérios de aceite e planos de implementação. |
| **4. Handoff** | Você revisa a prontidão das histórias e exporta o pacote para a equipe que vai implementar. |

A **Visão geral** mostra em que etapa o projeto está e qual é o próximo passo, com o botão que o executa.

## Dois jeitos de começar um projeto

- **Criar algo novo.** O desenho C4 nasce das fontes que você adicionar. Serve para um sistema que ainda não existe.
- **Evoluir um sistema existente.** O agente lê o código do sistema atual, e você confere o que a mudança toca. O projeto segue a aba [Evolução](funcionalidades/evolucao.md) antes de chegar ao backlog. Veja o fluxo de ponta a ponta em [Evoluir um sistema existente](comecar/evoluir-um-sistema.md).

## Onde a IA entra

O Senpai usa o agente de IA que já está instalado no seu computador: **Codex**, **Claude**, **Devin**, **Antigravity** ou **Copilot**. O app não pede login, ele usa o CLI do agente já autenticado. Veja [Agentes de IA](configuracao/agentes.md).

Você pode criar, abrir, importar e exportar projetos sem configurar nenhum agente. O agente só é necessário para gerar conteúdo: ler documentos, desenhar a arquitetura, gerar o backlog e conversar no chat.

:::tip Por onde seguir

1. [Baixe](comecar/download.md) e [instale](comecar/instalacao.md) o Senpai no seu computador.
2. Siga os [primeiros passos](comecar/primeiros-passos.md) para criar o primeiro projeto. Para mudar um sistema que já existe, siga [Evoluir um sistema existente](comecar/evoluir-um-sistema.md).
3. Leia os [conceitos](comecar/conceitos.md) para entender o vocabulário das telas.

:::
