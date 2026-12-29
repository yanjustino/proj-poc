---
title: Três níveis
description: Metodologia, instância do processo e cadeia de execução.
---

A HLP separa como trabalhar, como adaptar e como executar. Com essa separação, uma ferramenta pode mudar sem que o processo precise ser redefinido. O raciocínio se aproxima das [camadas descritas por Pressman e Maxim](./pressman.mdx#processo-métodos-e-ferramentas).

<DiagramaNiveis />

## Metodologia

Define o que deve permanecer governado, verificável e reutilizável em todo o SDLC. É comum a todas as iniciativas.

## Instância do processo

Adapta a metodologia à necessidade, ao risco, ao produto e à organização. Cada iniciativa define seus papéis, gates, políticas e evidências. É também aqui que se escolhe entre low-code, código tradicional ou uma combinação dos dois.

## Cadeia de execução

Implementa as decisões da instância:

- O **Senpai** transforma as fontes em arquitetura, backlog e handoff.
- O **Radahn** expressa a aplicação em YAML e a executa.
- O **MHL** é o motor dos workflows de IA: executa os fluxos do Senpai e conduz o trabalho com o Radahn-Agent.
- O **Operator** materializa a especificação.
- O **Kubernetes/EKS** fornece a base operacional.

A cadeia apoia e executa as decisões das pessoas. Ela não redefine papéis nem dispensa gates.
