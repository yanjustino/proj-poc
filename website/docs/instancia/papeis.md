---
title: Papéis
description: Composição do squad HLP e das capacidades compartilhadas.
---

O squad HLP tem um foco: refinar e desenvolver. Plataforma, dados e modelagem são capacidades compartilhadas entre vários squads.

| Papel | Quantidade | Alocação | Responsabilidade |
| --- | --- | --- | --- |
| Steward Context Engineer | 1 | Dedicado ao squad | Analista de sistemas especialista em refinamento, com forte conhecimento de negócio |
| Developers | 2 | Dedicados ao squad | Constroem e testam. Recomenda-se ao menos um sênior |
| PM, Product Manager | 1 | Compartilhável entre contextos | Visão de produto, objetivos e prioridades |
| SME de Portfólio | 1 | Compartilhável entre contextos | Conhecimento profundo do portfólio e do domínio |
| Platform Engineers | 2 | Suportam N squads | SRE, observabilidade, infraestrutura, cloud e FinOps |
| Data Engineer | 1 | Suporta N squads | No mínimo pleno. Cuida de SOR, SOT, SPEC e democratização de dados |

O [Comitê WAR](./comite-war.md) completa o modelo com a capacidade de arquitetura.

<DiagramaSquads />

Na [Portabilidade de Entrada](../cases/portabilidade-de-entrada.mdx), o time dedicado teve essa composição: 1 Steward e 2 Developers, com PM e SME compartilhados.

## Premissas

Se uma destas condições faltar, a carga volta para o squad e o método perde o efeito.

1. **Foco exclusivo em refinar e desenvolver.** O restante é absorvido pelas capacidades compartilhadas.
2. **A plataforma assume a carga operacional.** Observabilidade, infraestrutura, SRE, FinOps e cloud chegam ao squad como autosserviço.
3. **A engenharia de dados é centralizada.** O Data Engineer responde por SOR, SOT e SPEC.
