---
sidebar_position: 3
title: Conceitos
description: O vocabulário das telas do Senpai, de fonte a handoff.
---

# Conceitos

As telas do Senpai usam um vocabulário próprio. Esta página explica cada termo.

## As duas superfícies

**Dot.** É o Senpai no topo da tela. Recolhido, é um ícone na bandeja do Windows ou na barra de menus do Mac, e um notch de 260 × 40 px no Linux. No Windows, o notch é uma opção. Aberto, mostra o resumo do projeto escolhido em seis seções, aceita arquivos soltos e tem um chat compacto. Veja [O Dot](../funcionalidades/dot.md).

**Área de trabalho.** É a janela completa, em tela cheia no Mac e no Linux e maximizada no Windows. Cada projeto abre numa aba, com as abas internas **Início**, **Evolução** (só em evolução), **Ideias**, **Documentos**, **Arquitetura**, **Requisitos e decisões**, **Features**, **Logs** e **Compartilhar**. Todo botão do Dot com o ícone ↗ abre a área de trabalho no lugar certo.

| No Dot | Na área de trabalho |
| --- | --- |
| Visão geral | Início |
| Documentos | Documentos |
| Requisitos e decisões | Requisitos e decisões |
| Arquitetura | Arquitetura |
| Backlog | Features |
| Chat | Painel **Chat** (barra de título) e aba **Ideias** |

## O projeto

**Projeto.** Um sistema que você está desenhando. Algumas telas o chamam de *work-item* ou de *solução C4*. Ele pode ser de dois tipos:

- **Criar algo novo** (greenfield): o desenho nasce das fontes.
- **Evoluir um sistema existente** (brownfield): o código atual mostra o que já existe (**AS-IS**) e as fontes trazem a mudança (**TO-BE**). Veja [Evoluir um sistema existente](evoluir-um-sistema.md).

## Fontes

**Fonte** ou **documento.** Tudo o que dá contexto ao projeto: PDF, Word, ata, transcrição, página web, repositório, código, diagrama draw.io, contrato de API.

**Tipo do documento.** O que o documento é: Lei ou norma, Contrato, Política interna, Negócio, Técnico, Pesquisa e outros. O Senpai identifica o tipo sozinho, e você pode trocar.

**Autoridade.** Quanto uma fonte pesa sobre as outras. Vem do tipo, em quatro níveis: **informativa** < **institucional** < **contratual** < **obrigatória**. Uma fonte mais fraca não muda sozinha o que veio de uma mais forte.

**Sugestão.** Uma mudança que uma fonte quer fazer num item protegido: vindo de uma fonte mais forte, editado à mão ou travado. Ela espera você **Aplicar** ou **Descartar**. Sugestões pendentes bloqueiam o backlog.

**Referência.** Um texto que fica em Documentos só para o chat consultar. Não é processado e não entra no desenho.

## Arquitetura

**Hub C4.** O conjunto do desenho: diagramas C4 (contexto, contêineres, componentes, implantação), mapa de contextos, DER, requisitos, atributos de qualidade, ADRs e contratos.

**Requisitos.** Os códigos dizem o tipo: **FR** funcional, **BR** de negócio, **RN** regra de negócio, **DR** de dados e **IR** de integração.

**Atributos de qualidade.** **NFR** não funcional, **AC** restrição arquitetural e **CO** compliance.

**ADR.** Decisão arquitetural, numerada `ADR-001`, `ADR-002` e assim por diante.

**Visão dinâmica.** O caminho de um requisito funcional pelos contêineres. Cada uma mora no requisito dela.

**Dúvida em aberto.** Uma pergunta que as fontes não responderam. No desenho, é um campo vazio, como um contêiner sem tecnologia. Não bloqueia o backlog, mas as histórias são geradas sem essa resposta.

**Desenho pronto.** A marca que você põe quando o desenho foi revisado. Só depois dela o backlog é gerado.

## Backlog

**Feature.** Um pedaço do sistema que entrega valor. Chega pendente e precisa ser aprovada.

**História.** Uma parte de uma feature, com enunciado, critérios de aceite e cenários.

**Plano.** O plano de implementação de uma história: componentes afetados, dados, fluxo, erros, segurança, testes, riscos e tarefas.

**Definition of Ready (DoR).** A conferência que diz se uma história está pronta para desenvolvimento. É calculada pelo Senpai, sem IA.

**Reconciliação.** O plano que ajusta o backlog quando a arquitetura muda depois dele.

**Handoff.** O pacote em Markdown, JSON e Gherkin que vai para a equipe que vai implementar.

## Os bastidores

**Agente.** O CLI de IA instalado no seu computador que faz o trabalho: Codex, Claude, Devin, Antigravity ou Copilot.

**mhl.** O motor que executa os fluxos do Senpai. A pílula **mhl** no pé do Dot e na barra de status mostra se ele está conectado, e o botão ao lado reconecta.
