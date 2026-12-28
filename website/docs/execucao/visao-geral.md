---
title: Visão geral da cadeia
sidebar_label: Visão geral
description: Como as decisões da instância viram software em operação.
---

A cadeia de execução recebe as decisões da instância e as transforma em uma aplicação construída, implantada e observável.

<DiagramaCadeia />

| Elo | Responsabilidade |
| --- | --- |
| [MHL](./mhl.md) | Executa workflows de IA com agentes, ferramentas, memória, políticas, testes e supervisão humana |
| [Radahn ou código](./radahn.md) | Transforma a decisão arquitetural em aplicação, componentes, configurações e testes versionados |
| [Radahn Operator](./radahn.md#radahn-operator) | Converte a especificação aprovada em recursos prontos para implantação |
| [Kubernetes/EKS](./plataforma.md) | Fornece implantação, políticas, observabilidade, escalabilidade, segurança e recuperação |

## O que entra

Requisitos, arquitetura, políticas, critérios de aceitação e o COMO FAZER.

## O que sai

Uma aplicação versionada, testada, implantada e observável sobre caminhos aprovados.

## O que volta para o método

Sinais de operação, que alimentam o aprendizado e a validação. As decisões continuam com as pessoas.
