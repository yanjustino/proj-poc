---
sidebar_position: 2
title: Novidades
description: O que mudou no Senpai 0.3.7 e nas versões anteriores da série 0.3.
---

# Novidades

## 0.3.7

*Windows: 21/12/2026. Mac e Linux: 22/12/2026.*

A versão leva a trava do backlog numa evolução e o primeiro pacote para Linux. Tudo o que muda na aba Evolução vale só para projetos **Evoluir um sistema existente**. **Criar algo novo** não muda.

### O backlog espera a mudança

A aba Features, o **Desenho pronto → Gerar backlog** da Arquitetura e o Dot geravam o backlog de uma evolução por fora da aba Evolução: bastava o código lido. Agora os três mostram a pendência **Evolução** até existir o mapa do impacto e as decisões terem sido levadas ao desenho, com o botão **Abrir a Evolução**. Veja [A trava do backlog](../funcionalidades/evolucao.md#a-trava-do-backlog).

Um projeto cujo desenho já tinha sido marcado como pronto antes desta versão continua pronto.

### O chat conhece a evolução

O chat de Ideias e o modo Conversa do Chat, no Dot e no painel lateral, recebem o estado da evolução: a etapa, as mudanças confirmadas, as suas correções, o mapa e o que falta decidir. Eles também leem o código dos repositórios que vieram de uma pasta, só para leitura, e citam arquivo:linha. Repositório que veio por link ainda não entra.

### Referência ou mudança

Em Ideias, **Enviar para Documentos** pergunta se o texto descreve a mudança ou é só referência. A referência fica em Documentos para o chat consultar, fora da lista da mudança e do processamento. Na etapa **A mudança**, **Descrever conversando** abre uma conversa em Ideias, e o resumo dela vira a descrição da mudança.

### Documento grande não quebra a leitura

Com alguns documentos, um deles grande, **Ler os documentos**, o mapa e as perguntas falhavam com *slice bound must be an integer*. Corrigido.

### Só no Mac: ícone na barra de menus

O Dot recolhido virou ícone na barra de menus do Mac. O Dot aberto fica pendurado na barra, centralizado abaixo do notch, e abre junto com o app. No Windows e no Linux nada muda.

### Primeiro pacote para Linux

Um AppImage para Linux x64, pensado para o Red Hat 9, que leva junto a WebKitGTK 4.1 que o Red Hat não tem. Veja [Instalação](../comecar/instalacao.md).

## 0.3.6

*21/12/2026.* O registro `logs/app.log` ficou mais claro: tempos medidos e avisos de "ok" saem como *frontend:*, e *frontend error* ficou só para erro de verdade. O resto é igual à 0.3.5.

## 0.3.5

*20/12/2026.* Chegou a aba **Evolução**, um caminho próprio para evoluir um sistema que já existe, em seis etapas: o retrato do código, a lista do que muda, o mapa de impacto, as decisões, o desenho e as features. O agente sempre lê o código. Você confere o mapa, com o trecho de código de cada regra, e responde o que nenhum documento respondeu. *Ainda não sei* é uma resposta aceita e continua como dúvida nas features.

Numa medição com uma loja virtual, as features passaram a dizer 12 das 18 regras atuais que a mudança afeta, contra 2 no fluxo anterior.

## 0.3.4

*19/12/2026.*

- **DER vazio não apaga mais o atual.** Se o agente devolver um DER sem nenhuma entidade, o Senpai mantém o que existe e avisa da falha.
- **Lacunas do desenho.** As perguntas que os documentos deixaram em aberto aparecem na Arquitetura. A aba Features avisa delas antes de gerar o backlog, sem bloquear.
- **Features planejadas visíveis.** Durante a geração, a lista mostra todas as features planejadas e quantas já estão prontas.
- **Classificação dos documentos.** Ao processar um lote, a tela mostra qual documento está sendo classificado.
- **Servidores MCP.** Na aba Ideias, cada servidor mostra se funciona e tem um teste de conexão.
- **Cabeçalho mais baixo.** O nome e o tipo do projeto dividem uma linha.

## 0.3.1 a 0.3.3

Correções encontradas no Windows: o proxy do Devin, o Claude via AWS, ajustes de telas e o motor mhl 3.8.0, com telas mais rápidas.

## 0.3.0

*17/12/2026.*

- **As dúvidas chegam ao backlog.** O que os requisitos e os atributos deixaram sem resposta aparece em **Questões abertas** da feature afetada.
- **O prazo de medição não é mais inventado.** O Senpai usa o prazo que um documento der. Sem prazo, diz a partir de quando dá para medir.
- **Botão Fechar app**, que pergunta antes quando há trabalho em andamento.
- **Só aparecem os agentes instalados**, nas configurações e na aba Ideias.
- **Botão Corrigir nos avisos do desenho C4**, que abre o editor no campo certo.
- **Excluir projeto pelo Dot**, em **Trocar**, com o nome digitado para confirmar.
