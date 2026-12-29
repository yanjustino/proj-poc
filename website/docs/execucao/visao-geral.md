---
title: Visão geral da cadeia
sidebar_label: Visão geral
description: Como as decisões da instância viram software em operação.
---

A cadeia de execução apoia as decisões da instância e as transforma em uma aplicação construída, implantada e observável. O **Senpai** prepara o que será construído, e o **Radahn** constrói.

<DiagramaCadeia />

| Elo | Responsabilidade |
| --- | --- |
| [Senpai](./senpai.md) | Transforma documentos e repositórios em arquitetura C4, backlog e pacote de handoff |
| [Radahn ou código](./radahn.md) | Transforma a decisão arquitetural em uma aplicação versionada e testada. No Radahn, a API é declarada em YAML |
| [Radahn Operator](./radahn.md#radahn-operator) | Converte a especificação aprovada em recursos prontos para implantação |
| [Kubernetes/EKS](./plataforma.md) | Fornece implantação, políticas, observabilidade, escalabilidade, segurança e recuperação |

## O motor por baixo

O [MHL](./mhl.md) executa os workflows de IA do Senpai e conduz o trabalho com o Radahn-Agent. Ele cuida de agentes, ferramentas, memória, políticas, testes e supervisão humana, para que as duas ferramentas sigam o mesmo tipo de controle.

## Entre o Senpai e o Radahn

O [Comitê WAR](../instancia/comite-war.md) fica entre os dois. O Senpai propõe a arquitetura e o backlog, o comitê decide o COMO FAZER e o squad constrói a partir dessa decisão.

## O que entra

Documentos, repositórios, políticas e as decisões da instância, como critérios de aceite e o COMO FAZER.

## O que sai

Uma aplicação versionada, testada, implantada e observável sobre caminhos aprovados.

## O que volta para o método

Sinais de operação, que alimentam o aprendizado e a validação. As decisões continuam com as pessoas.
