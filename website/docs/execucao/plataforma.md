---
title: Plataforma
description: A base operacional comum sobre Kubernetes/EKS.
---

A plataforma dá a cada aplicação um caminho aprovado até a produção. Na HLP, ela se apoia em Kubernetes/EKS e existe antes de a demanda chegar.

## O que ela oferece

- **Implantação** por pipelines prontos e autosserviço.
- **Observabilidade** com logs, métricas e telemetria.
- **Segurança e políticas** aplicadas no caminho de entrega.
- **Escalabilidade e resiliência** como parte da base.
- **Recuperação** para voltar a um estado saudável.

## Quem cuida dela

Dois Platform Engineers atendem N squads. Eles reúnem conhecimento de SRE, observabilidade, infraestrutura, cloud e FinOps. O squad consome essas capacidades sem assumir sua operação.

## O papel dos dados

Um Data Engineer compartilhado responde pela democratização de dados e pela criação de SOR, SOT e SPEC. O squad encontra dados governados e reutilizáveis entre contextos.

## O retorno para o ciclo

Os sinais de operação alimentam a [medição de resultados](../cases/medir-resultados.md) e o próximo ciclo. Uma falha recorrente pode indicar um requisito incompleto ou uma decisão de arquitetura que precisa ser revista.
