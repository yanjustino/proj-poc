---
title: Comitê WAR
description: Como a modelagem é resolvida antes da construção.
---

O Comitê WAR (Well Architecture Review) absorve a demanda de modelagem de todos os squads. O time entra com o problema e sai com o **COMO FAZER**: arquitetura decidida, padrões definidos e caminho de construção acordado.

<DiagramaWar />

O comitê não começa do zero. O C4, os ADRs e os contratos propostos com o [Senpai](../execucao/senpai.md) servem de ponto de partida para a decisão.

## Quem participa

| Papel | Contribuição |
| --- | --- |
| Staff Software Engineers | Padrões de implementação, decomposição, riscos de engenharia e viabilidade |
| Solutions Architects | Arquitetura, integrações, contratos e aderência aos paved roads |
| Engineering Managers | Capacidade, dependências entre times e compromisso com a decisão |

## O que o squad recebe

- A arquitetura decidida, com seus contratos e integrações.
- Os padrões que a construção deve seguir.
- O caminho de construção: [Radahn](../execucao/radahn.md), código tradicional ou os dois.
- Os ADRs e RFCs que explicam as escolhas.
