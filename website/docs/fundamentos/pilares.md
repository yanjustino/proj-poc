---
title: Harness, Low-Code e Plataforma
sidebar_label: Os três pilares
description: As capacidades que sustentam a HLP.
---

## Harness: inteligência sob controle

O harness é tudo o que envolve o modelo e orienta seu uso: contexto, fontes, políticas, verificações e supervisão humana. Ele ajuda a entender, planejar, modelar e construir.

O [Senpai](../execucao/senpai.md) leva esse pilar ao dia a dia do discovery. Ele transforma documentos e repositórios em arquitetura, backlog e handoff, e deixa as decisões com o time.

Por baixo, o [MHL](../execucao/mhl.md) torna os workflows executáveis, legíveis, testáveis e auditáveis. O programa mantém o controle do fluxo.

## Low-Code: velocidade quando fizer sentido

O [Radahn](../execucao/radahn.md) executa APIs declaradas em YAML, com validações, consultas e integrações reutilizáveis. O **Radahn-Agent** ajuda os Developers a escrever essa configuração, e o **Radahn Operator** prepara a entrega para a plataforma.

Seu uso é uma opção da instância. Código tradicional continua válido, e os dois caminhos seguem as mesmas regras de versionamento, revisão e testes.

## Plataforma: base operacional comum

Autosserviço, políticas, implantação, observabilidade e recuperação tornam a entrega repetível. O [Kubernetes/EKS](../execucao/plataforma.md) sustenta essa capacidade e conecta a especificação à operação.

## Como os pilares se combinam

| Momento | Harness | Low-Code | Plataforma |
| --- | --- | --- | --- |
| Entender e planejar | Refina a demanda no Senpai, com contexto e supervisão | | Já está disponível antes da demanda |
| Modelar | Propõe C4, ADRs e backlog no Senpai | Informa o que pode ser reutilizado | Oferece os paved roads |
| Construir | Governa o trabalho dos agentes com o MHL | Gera e compõe a aplicação no Radahn | Fornece os pipelines |
| Operar | Usa os sinais no próximo ciclo | Evolui a especificação | Publica, observa e recupera |
