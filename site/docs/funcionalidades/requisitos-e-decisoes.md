---
sidebar_position: 6
title: Requisitos e decisões
description: Requisitos, atributos de qualidade, ADRs, contratos, visões dinâmicas e as sugestões que esperam a sua revisão.
---

# Requisitos e decisões

A aba **Requisitos e decisões** reúne o que o sistema precisa fazer e as decisões do desenho C4. Eles mudam com as fontes e na aba Arquitetura. Para pedir uma mudança, use o chat.

<Tela src="/img/telas/area-requisitos.jpg" legenda="Requisitos e decisões: as subabas, as sugestões pendentes e a tabela Campo, Valor atual e Proposta da fonte." />

## As subabas

| Subaba | O que reúne | Códigos |
| --- | --- | --- |
| **Requisitos** | Funcionais, de negócio, regras de negócio, de dados e de integração. Também as notas: lacunas, perguntas abertas e fora do escopo. | FR, BR, RN, DR, IR |
| **Atributos de qualidade** | Não funcionais, restrições arquiteturais e compliance. | NFR, AC, CO |
| **Decisões arquiteturais** | As ADRs. | ADR |
| **Contratos** | OpenAPI e AsyncAPI por contêiner. | |

Use a busca (*Buscar por código ou texto — FR-008, credenciamento…*) e os filtros por tipo. Cada item pode ter selos: **sugestão**, **IA** (inferido pela IA, sem trecho direto nas fontes), o tipo de mudança e a prioridade MoSCoW.

## Mudar um item

Aqui os itens são só leitura. Para mudar um:

1. Clique em **Pedir mudança**. O chat abre no modo **Agente**, com o item citado.
2. Escreva o que deve mudar e envie.
3. Revise a proposta e clique em **Aplicar**. Veja [Chat e Ideias](chat-e-ideias.md#modo-agente).

O botão **Documento** abre a seção inteira como documento.

## Sugestões

Uma sugestão nasce quando uma fonte quer mudar um item protegido: um item que veio de uma fonte com mais autoridade, que foi editado à mão ou que está travado.

O topo da aba mostra **N sugestões pendentes**: *Revise as mudanças propostas pelas fontes antes de marcar o desenho como pronto.*

Cada cartão traz:

- **Pedido por** (a fonte que quer mudar) e **Protegido por** (a fonte que protege), com o nível de autoridade. Em conflito direto, aparece *Contradiz* (item), *de* (fonte).
- A justificativa e o trecho citado da fonte.
- A tabela **Campo**, **Valor atual** e **Proposta da fonte**.

<Tela src="/img/telas/dot-requisitos.webp" legenda="No Dot, as sugestões pendentes aparecem com o botão Revisar." />

Para decidir:

1. Leia a proposta e o motivo.
2. Em conflito, marque **Não mudar este campo: fica como está hoje no projeto** nos campos que não devem mudar. O aviso mostra o texto de quando a sugestão foi criada e o de hoje.
3. Clique em **Aplicar** ou **Descartar**.

Se o item não existe mais, o cartão diz *Este item não existe mais. Não há o que aplicar: descarte a sugestão.*

Quando uma fonte pede para remover vários itens pelo mesmo motivo, contra a mesma proteção, as remoções dividem um cartão, como **Remove 3 elementos**. O motivo aparece uma vez, e cada item vem numa linha, com o código e o nome. **Aplicar as 3** e **Descartar as 3** resolvem todas. O **Descartar** de uma linha descarta só aquela remoção, e o item fica.

:::warning Sugestões bloqueiam o backlog

Enquanto houver sugestões pendentes, o desenho não pode ser marcado como pronto.

:::

As sugestões de requisitos, visões dinâmicas, atributos e ADRs ficam nesta aba. As do desenho, do DER e do mapa de contextos ficam na aba [Arquitetura](arquitetura.md#avisos-e-prontidão).

## Visões dinâmicas

A visão dinâmica mostra por quais contêineres um requisito funcional passa. O backlog usa essa informação para saber o que cada história toca.

- Na linha do requisito: o botão **Visão dinâmica**, ou o selo da visão, como *desatualizada*.
- No detalhe: **Gerar visão dinâmica**, **Regerar visão** e **Editar passos**.
- Se a visão usa relações que o diagrama não tem, aparece *Faltam N relações no diagrama de contêineres*, com **Adicionar aos contêineres**.
- Em lote: o botão **Visões dinâmicas**, no topo, abre **Gerar as que faltam…** e **Regerar todas (N)**.

## ADRs

- **Rejeitar** pede o motivo: *Por que ela não vale para este projeto?* A ADR rejeitada sai do desenho, do DER, do mapa e do backlog.
- **Reabrir** devolve a ADR ao status anterior.

O desenho precisa de ao menos uma ADR para ficar pronto.

## Contratos

1. Na subaba **Contratos**, clique em **Gerar contratos**.
2. A tabela mostra **Contêiner**, **Papel**, **Endpoints**, **Eventos**, **Especificações** e **Atualizado**.
3. Use **Regerar** ou **Pedir mudança** para ajustar.

Os contratos são OpenAPI (APIs) e AsyncAPI (eventos), um por contêiner. Eles vão para o pacote de handoff.
