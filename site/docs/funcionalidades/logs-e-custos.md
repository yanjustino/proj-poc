---
sidebar_position: 11
title: Logs e custos
description: Execuções, taxa de sucesso, duração, chamadas de LLM, tokens e custo de cada projeto.
---

# Logs e custos

O Senpai mostra cada execução, chamada de LLM, token e centavo. A aba **Logs** de cada projeto diz como as execuções terminaram, quanto duraram e quanto consumiram.

<Tela src="/img/telas/area-logs.jpg" legenda="A aba Logs: indicadores, gráficos no tempo e a tabela por tipo de execução." />

## Filtros

Os filtros valem para a tela inteira.

- **Período:** **24 h**, **7 dias**, **30 dias** (padrão) ou **Tudo**.
- **Tipo:** Desenho, Discovery, Delivery, Desenvolvimento, Edição e Outros. Só aparecem se houver mais de um tipo.
- **Resultado:** **Todos os resultados**, **Concluídas**, **Falhas**, **Canceladas**, **Em andamento / aguardando** ou **Sem registro**.
- **Busca:** *Buscar por título, fonte, artefato ou id*.

A tela não se atualiza sozinha. Clique em **Atualizar**.

## Indicadores

| Indicador | O que mostra |
| --- | --- |
| **Execuções** | Quantas houve e quantas concluíram. |
| **Sucesso** | A taxa de sucesso, com falhas e canceladas. |
| **Duração mediana** | A mediana e o p90. |
| **Chamadas de LLM** | O total e a média por execução. |
| **Tokens** | Entrada, saída e quanto do contexto veio do cache. |
| **Custo** | O total em US$ e a média por execução. |

## Gráficos e tabelas

- **Execuções no tempo**, empilhado por tipo.
- **Consumo no tempo**, em **Custo**, **Tokens** ou **Chamadas**.
- **Por tipo de execução**: execuções, sucesso, duração mediana, chamadas, tokens e custo de cada tipo, como *Desenho · Processar fonte* ou *Desenho · DER*. Clique numa linha para filtrar.
- **Execuções**: a lista completa, agrupada por dia e ordenável. **Mostrar mais…** carrega de 100 em 100.

## O detalhe de uma execução

Clique numa execução para ver:

- resultado, início, fim, duração, fonte, artefato e onde parou;
- o erro, os passos e os avisos do log;
- cada chamada de LLM, com agente, modelo, tokens, custo e a **Resposta bruta**;
- o **Log completo**, com **Copiar log**.

## Como o custo é calculado

O custo aparece em US$. Abaixo de um centavo, aparece *< US$ 0,01*. Ele pode ser:

- **informado**, quando o agente diz quanto custou;
- **estimado**, quando o Senpai calcula pelos tokens;
- **informado + estimado**, numa mistura dos dois;
- **estimativa parcial**, quando algumas chamadas ficaram sem estimativa.

## Outros lugares com consumo

- A pílula de tokens na barra de status mostra o cache, a entrada, a saída e o custo do projeto aberto.
- A aba **Início** tem **Consumo por dia** e **Consumo por fase**.
- O rodapé da **Visão geral** do Dot resume tokens, custo e tempo.
- Cada fonte processada mostra, debaixo do nome, a duração, as chamadas, os tokens e o custo da última leitura.

## Avisos do sistema

Quando um lote de gerações termina, o Senpai manda uma notificação do sistema operacional: *gerações concluídas* ou *falha na geração*. Uma falha sempre avisa. Um sucesso avisa quando a janela está sem foco ou quando o lote levou um minuto ou mais.

## O registro do app

O Senpai grava um registro em `logs/app.log`, dentro da pasta de dados. Veja [onde ficam os dados](../configuracao/dados-e-git.md#onde-ficam-os-dados). Desde a 0.3.6, o rótulo *frontend error* aparece só para erros de verdade, e os tempos medidos aparecem como *frontend:*.
