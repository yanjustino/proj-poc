---
title: Engenharia de software na era da IA
sidebar_label: Engenharia na era da IA
description: A visão de engenharia que sustenta as escolhas da HLP.
---

Quando um agente escreve código em minutos, a velocidade de digitação deixa de limitar a entrega. O limite passa a ser outro: saber o que construir, decidir como e verificar se ficou certo.

Os fundamentos continuam os mesmos. Comunicação, planejamento, modelagem, construção e implantação já organizavam a engenharia de software [em Pressman e Maxim](./pressman.mdx). A IA muda o peso de cada uma.

A HLP trata essas três atividades como o centro da engenharia. Esta página explica as escolhas que decorrem disso.

## O contexto é um artefato de engenharia

Um modelo trabalha com o que recebe. Se o requisito é ambíguo, a resposta pode parecer boa e ainda assim resolver o problema errado.

Por isso o contexto tem responsável. O **Steward Context Engineer** participa da oportunidade à construção e mantém requisitos, decisões e backlog consistentes. Esses artefatos são versionados, como o código. O [Senpai](../execucao/senpai.md) apoia esse trabalho: liga cada requisito às fontes e mostra o que elas deixaram sem resposta.

## O programa conduz, o modelo contribui

Deixar um agente decidir sozinho o próximo passo dificulta repetir, testar e auditar o trabalho. Na HLP, a sequência fica no programa: o [MHL](../execucao/mhl.md) define os passos, os limites e os pontos de parada. O modelo atua dentro de cada passo.

O conteúdo gerado ainda pode variar. O que se torna previsível é o caminho, junto com as verificações que a resposta precisa passar.

## A decisão vem antes da geração

Gerar código sobre uma arquitetura indefinida multiplica o retrabalho. O [Comitê WAR](../instancia/comite-war.md) resolve a modelagem antes da construção, e o squad sai de lá com o **COMO FAZER**. O registro dessa decisão também serve de contexto para os agentes.

## Confiança exige evidência

Uma resposta convincente não prova que o software funciona. Cada etapa da HLP deixa algo que outra pessoa pode conferir: um requisito, um ADR, um teste, uma métrica. Nos workflows de IA, ficam registrados entradas, saídas, tentativas, custos e checkpoints.

## A plataforma limita o impacto do erro

Se a construção acelera, mais mudanças chegam à produção. Caminhos aprovados garantem que cada uma já nasça com observabilidade, segurança e recuperação, sem depender da memória de quem publicou.

## A responsabilidade continua humana

A IA participa de quase todas as etapas, mas nenhuma delas responde a um agente.

| Momento | A IA pode | O programa verifica | A pessoa decide |
| --- | --- | --- | --- |
| Discovery | Propor requisitos e apontar lacunas | Políticas e formato da resposta | O que tem valor e prioridade |
| Modelagem | Rascunhar C4, ADRs e histórias | Consistência e rastreabilidade | A arquitetura e seus trade-offs |
| Construção | Gerar low-code, código e testes | Testes e políticas | Se a mudança pode ser integrada |
| Operação | Resumir sinais e sugerir hipóteses | Limites e alertas | Como responder e o que aprender |

## O que ainda precisa de atenção

- **Revisão pode virar gargalo.** Se o volume gerado crescer mais que a capacidade de revisar, o lead time não melhora.
- **Gate demais também custa.** Ajuste a quantidade de aprovações ao risco da iniciativa.
- **O Comitê WAR é compartilhado.** Uma fila longa ali atrasa todos os squads.
- **Artefato desatualizado engana pessoas e agentes.** Manter o contexto é trabalho contínuo.

Nos cases, a espera por integrações externas pesou mais do que a escrita de código. Veja os [aprendizados](../cases/aprendizados.md). Para uma visão de governança mais ampla, consulte o [NIST AI RMF](https://www.nist.gov/itl/ai-risk-management-framework).
