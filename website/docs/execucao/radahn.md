---
title: Radahn
description: Construção com low-code, código tradicional e Radahn Operator.
---

O Radahn acelera a construção de aplicações modernas com especificações, componentes e integrações reutilizáveis. Ele transforma a decisão arquitetural em aplicação, configurações e testes versionados.

## Como o squad trabalha

1. O squad recebe o COMO FAZER do [Comitê WAR](../instancia/comite-war.md).
2. Os Developers usam o MHL para interagir com o **Radahn-Agent** e gerar o low-code.
3. O time revisa por pares e constrói os testes automatizados.
4. A especificação aprovada segue para o Operator.

## Low-code ou código tradicional

A escolha pertence à instância. Estas perguntas ajudam a decidir:

| Pergunta | Se a resposta for sim |
| --- | --- |
| Os componentes e integrações existentes cobrem a maior parte da solução? | O Radahn tende a acelerar |
| A regra de negócio ou o desempenho exige controle fino? | Considere código tradicional |
| Só uma parte da solução é específica? | Combine os dois |

Os dois caminhos passam por versionamento, revisão e testes.

No case do [SRO](../cases/sro.mdx), a squad valida o Radahn para transmitir arquivos e para atender telas antes de adotá-lo nas funcionalidades de negócio.

## Radahn Operator

O Operator converte a especificação e a configuração aprovadas em recursos prontos para implantação pelos caminhos da plataforma. A passagem mantém o versionamento, as políticas e as evidências produzidas pela instância.
