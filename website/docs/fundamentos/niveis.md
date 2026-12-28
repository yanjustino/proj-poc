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

- O **MHL** controla e audita os workflows de IA.
- O **Radahn** expressa e constrói a aplicação.
- O **Operator** materializa a especificação.
- O **Kubernetes/EKS** fornece a base operacional.

A cadeia recebe as decisões prontas. Ela não redefine papéis nem dispensa gates.
