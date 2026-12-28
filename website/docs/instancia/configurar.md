---
title: Configurar uma instância
description: Um roteiro para adaptar a HLP a uma iniciativa.
---

Uma instância traduz a metodologia para o seu contexto. Este roteiro reúne as decisões que precisam estar claras antes da primeira demanda.

:::note[Roteiro sugerido]
A HLP v3 ainda não define um formato oficial de instância. Use o modelo abaixo como ponto de partida e ajuste-o com o que aprender.
:::

## 1. Enquadre a iniciativa

Descreva o produto, a necessidade e o risco. O risco orienta quantos gates você precisa e quem deve aprová-los.

## 2. Confirme as premissas

- O squad pode se dedicar a refinar e desenvolver?
- A plataforma já oferece caminhos de autosserviço?
- Existe engenharia de dados compartilhada?

Consulte também os [aprendizados](../cases/aprendizados.md) das primeiras squads. Resolva o que faltar antes de esperar os ganhos do método. As [premissas](./papeis.md#premissas) explicam o motivo.

## 3. Nomeie as pessoas

Preencha os [papéis](./papeis.md) com nomes. Combine com o Comitê WAR como o squad leva um problema até ele.

## 4. Defina gates e evidências

Para cada gate, registre quem aprova e qual artefato sustenta a aprovação.

## 5. Escolha o caminho de construção

Decida entre Radahn, código tradicional ou uma composição dos dois. Registre a decisão em um ADR.

## 6. Registre a linha de base

Meça a situação atual antes de começar. Registre também como a estimativa foi feita e quais papéis ela inclui. Sem isso, não há com o que [comparar o resultado](../cases/medir-resultados.md).

## Modelo para copiar

```yaml title="instancia.yaml"
iniciativa: nome-da-iniciativa
risco: medio # baixo, medio ou alto

riscos:
  - descricao: ""
    responsavel: ""
    proxima_acao: ""
    prazo: ""
    gatilho_de_bloqueio: ""

papeis:
  pm: ""
  sme_portfolio: ""
  steward_context_engineer: ""
  developers: ["", ""]

construcao: composicao # radahn, codigo ou composicao

gates:
  - nome: Demanda refinada
    aprova: [pm, steward_context_engineer, sme_portfolio]
    evidencia: Requisitos, PRD e plano versionados
  - nome: Arquitetura decidida
    aprova: [comite_war]
    evidencia: C4 e ADRs registrados
  - nome: Incremento verificado
    aprova: [developers]
    evidencia: Revisão por pares e testes automatizados
  - nome: Pronto para operar
    aprova: [platform_engineers]
    evidencia: Observabilidade e recuperação verificadas

linha_de_base:
  horas_estimadas: ""
  papeis_incluidos_na_estimativa: []
  lead_time: ""
  frequencia_de_implantacao: ""
  falhas_de_mudanca: ""
  tempo_de_recuperacao: ""
  retrabalho: ""
```
