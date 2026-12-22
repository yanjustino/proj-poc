---
sidebar_position: 8
title: Handoff
description: Revisar a prontidão das histórias e exportar o pacote para a equipe que vai implementar.
---

# Handoff

O handoff é o pacote que vai para a equipe que vai implementar: especificações, critérios de aceite, cenários, contratos, ADRs e planos. Ele é gerado sem IA, a partir do que já está no projeto.

## Onde exportar

Três caminhos levam ao mesmo pacote:

- aba **Features** → **Pacote de handoff** (aparece quando há histórias);
- aba **Início** → **Exportar handoff**, quando o próximo passo é a entrega;
- Dot → **Visão geral** → **Exportar handoff**.

## Antes de exportar: a prontidão

Confira a prontidão em três lugares:

- o resumo no cabeçalho da aba Features: quantas histórias estão prontas para entrega;
- o selo de cada história: **pronta p/ dev**, **pronta, c/ ressalvas**, **sem plano** ou **bloqueada**;
- a etapa **Handoff** no Dot, que diz *pronto para exportar* quando tudo está pronto.

O pacote não barra histórias que não estão prontas: elas entram marcadas como não prontas no `spec.md` e no `README.md`.

## Exportar

1. Clique em **Pacote de handoff**.
2. Escolha uma pasta no diálogo **Exportar pacote de handoff**.
3. O Senpai grava a pasta `senpai-handoff-` seguida do id do projeto. Se ela já existir, cria outra com ` (2)` no fim.

A mensagem final diz onde o pacote ficou, quantas histórias ele leva e quantas ainda não estão prontas.

## O que vai no pacote

```text
senpai-handoff-(projeto)/
├── README.md                 índice das histórias e status da DoR
├── AGENTS.md                 como um agente de código deve usar o pacote
├── .agents/skills/           as skills do projeto
├── docs/
│   ├── arquitetura.md        C4 e DER em Mermaid, e o delta AS-IS → TO-BE
│   ├── modelo-de-dados.dbml  só com DER físico
│   ├── adr/                  uma ADR por arquivo
│   └── contratos/            openapi.json e asyncapi.json por contêiner
└── specs/
    └── (feature)/(história)/
        ├── spec.md           enunciado, critérios de aceite, regras, rastreabilidade, DoD
        ├── plan.md           o plano de implementação
        ├── tasks.md          as tarefas
        ├── historia.feature  os cenários em Gherkin
        ├── openapi.json
        ├── asyncapi.json
        └── anexos/           os arquivos anexados à história
```

Ficam fora as histórias de features rejeitadas e as histórias obsoletas.

:::tip Para agentes de código

O `AGENTS.md` e as skills em `.agents/skills/` deixam o pacote pronto para um agente de código, como Codex ou Claude, implementar história por história.

:::

## Handoff não é exportar o projeto

A aba **Compartilhar** tem o **Exportar projeto**, que gera um .zip com o projeto inteiro para abrir em outro Senpai. O handoff é só o que a equipe de implementação precisa. Veja [Projetos](projetos.md#abrir-importar-e-exportar).
