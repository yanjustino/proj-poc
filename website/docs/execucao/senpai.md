---
title: Senpai
description: Como o Senpai leva documentos e repositórios até a arquitetura, o backlog e o handoff.
---

O Senpai transforma documentos e repositórios em arquitetura C4 e em um backlog de histórias. A entrega é um pacote de handoff com especificações, critérios de aceite, contratos e planos de implementação.

Na HLP, ele apoia duas etapas do [fluxo](../instancia/fluxo.mdx): **explorar e refinar** e **definir artefatos de decisão**. É um aplicativo desktop para Windows, Mac e Linux, e seus fluxos de IA rodam sobre o [MHL](./mhl.md).

## Da fonte ao handoff

<DiagramaSenpai />

| Etapa | O que acontece | O que a pessoa decide |
| --- | --- | --- |
| Fontes | PDFs, atas, links, transcrições e repositórios entram como contexto | Quais fontes entram e o tipo de cada uma |
| Arquitetura | As fontes alimentam os diagramas C4, os requisitos, os atributos de qualidade, os ADRs e os contratos | Quais sugestões aplicar e quando o desenho está pronto |
| Backlog | Features e histórias ganham critérios de aceite e planos de implementação | Quais features aprovar ou rejeitar |
| Handoff | O pacote reúne o que a construção precisa | Quando as histórias estão prontas para entrega |

## O que ele traz para o discovery

### Uma fonte fraca não apaga uma forte

Cada documento tem um nível de autoridade: informativa, institucional, contratual ou obrigatória. Se uma ata tenta mudar um requisito que veio de uma norma, a mudança vira uma **sugestão** e espera a decisão de uma pessoa. Enquanto houver sugestões pendentes, o backlog não é gerado.

![Tela do Senpai com quatro sugestões pendentes. Cada uma mostra a fonte que pediu a mudança, a fonte que protege o item, o valor atual e a proposta.](/img/senpai/requisitos.jpg)

*Projeto fictício de reserva de salas. As entrevistas pedem mudanças em itens protegidos pelas regras de reserva. Captura de uma versão anterior do Senpai.*

### As dúvidas ficam visíveis

O que os documentos não respondem fica registrado como lacuna ou dúvida em aberto. O time pode responder, seguir sem resposta e marcar o impacto, ou descartar a dúvida. As que seguem abertas aparecem na feature que elas afetam.

### A prontidão é conferida sem IA

A **Definition of Ready** de cada história é calculada pelo programa. Ela indica se a história está pronta, sem plano ou bloqueada. O pacote de handoff também é montado sem IA, a partir do que já está no projeto.

## Sistema novo ou existente

- **Criar algo novo.** A arquitetura nasce das fontes.
- **Evoluir um sistema existente.** O agente lê o código atual e mapeia o impacto da mudança, com citações de arquivo e linha. O backlog só é liberado depois que as decisões do time chegam ao desenho.

## Quem usa na HLP

| Papel | Como o Senpai ajuda |
| --- | --- |
| PM e SME de Portfólio | Trazem as fontes, respondem às dúvidas e validam regras e prioridades |
| Steward Context Engineer | Mantém fontes, requisitos, decisões e backlog consistentes |
| [Comitê WAR](../instancia/comite-war.md) | Parte do C4, dos ADRs e dos contratos propostos para decidir a arquitetura |
| Developers | Recebem histórias com critérios de aceite, cenários e plano |

O desenho do Senpai é uma proposta. A arquitetura continua sendo decidida pelo Comitê WAR.

## O que segue para a construção

O pacote é uma pasta de arquivos em formatos abertos:

- a arquitetura em Markdown, com os diagramas C4 e o modelo de dados;
- um arquivo por ADR;
- contratos OpenAPI e AsyncAPI;
- especificação, plano, tarefas e cenários em Gherkin para cada história;
- um `AGENTS.md` que orienta agentes de código.

Esse material dá contexto à construção com [Radahn ou código tradicional](./radahn.md).

## O MHL como motor

O Senpai é a ferramenta que o time usa. O [MHL](./mhl.md) executa os workflows por trás dela: incorporar uma fonte, atualizar o desenho, gerar features, mapear o impacto de uma mudança e ajustar o backlog quando a arquitetura muda.

O modelo vem do agente já instalado no computador: Codex, Claude, Devin, Antigravity ou Copilot. O Senpai não tem IA própria. Sem um agente, ainda é possível criar, abrir, importar e exportar projetos.

:::note[Versão de referência]
Esta página descreve o Senpai 0.3.14.
:::
