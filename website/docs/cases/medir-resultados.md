---
title: Medir resultados
description: Quatro lentes para avaliar uma instância e o que já foi observado.
---

A HLP busca reduzir o tempo até a entrega sem elevar falhas, retrabalho ou risco operacional. Para saber se isso acontece, avalie quatro lentes em conjunto.

| Lente | O que observar | Evidência na Portabilidade |
| --- | --- | --- |
| Tempo | Lead time, horas e frequência de implantação | 960 h, frente a 1.760 h estimadas. Lead time médio de 4,1 dias por história |
| Estabilidade | Falhas de mudança e recuperação | Ainda não medida. Depende da entrada em produção |
| Qualidade | Testes, defeitos e retrabalho | Parcial. Os fechamentos das sprints 7 e 8 não registram bugs críticos. A validação integrada é a próxima etapa |
| Valor | Feedback de devs, gestores e clientes, além de manutenção | Ainda não medido |

A Portabilidade traz uma evidência favorável sobre o **esforço de construção**. Estabilidade e valor precisam de dados de produção. As [métricas DORA](https://dora.dev/guides/dora-metrics/) ajudam a acompanhar tempo e estabilidade.

## O ciclo de melhoria

1. **Registre a linha de base.** Anote a estimativa, como ela foi feita e o desempenho atual.
2. **Execute a instância.** Aplique o fluxo, os papéis, os gates e a cadeia técnica.
3. **Compare as quatro lentes.** Mostre também transbordos, cancelamentos e o que ficou fora.
4. **Ajuste a metodologia.** Use Demo e PDCA para levar os [aprendizados](./aprendizados.md) à próxima squad.

## Cuidados com a comparação

- Diga se a referência é uma estimativa ou uma medição.
- Informe quais papéis entram na conta de horas.
- Use a mesma definição de início e fim para calcular lead time.
- Não projete o resultado de uma squad para todas as outras.
