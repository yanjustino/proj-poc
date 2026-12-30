---
sidebar_position: 2
title: Primeiros passos
description: Do primeiro documento ao pacote de handoff, com o caso de exemplo da reserva de salas.
---

# Primeiros passos

Este roteiro leva um projeto do zero ao pacote de handoff. Ele usa o caso de exemplo **Reserva de salas**, com fontes fictícias: briefing, ata, regras de negócio, diretrizes técnicas e entrevistas.

[Baixe o caso de exemplo](pathname:///downloads/caso-reserva-salas.zip) e descompacte numa pasta. O zip traz as oito fontes e um `README.md` com o gabarito do que um bom processamento deve encontrar.

:::tip Vai mudar um sistema que já existe?

Este roteiro é para **Criar algo novo**. Para uma mudança num sistema que já está no ar, siga [Evoluir um sistema existente](evoluir-um-sistema.md).

:::

:::info Antes de começar

Você precisa do Senpai [instalado](instalacao.md) e de um [agente de IA](../configuracao/agentes.md) configurado. Processar as fontes consome tokens do seu agente.

:::

## 1. Abra o Dot e escolha o agente

1. Abra o Dot. No Windows e no Mac, ele já começa aberto; se estiver recolhido, clique no ícone do Senpai na bandeja, perto do relógio, ou na barra de menus do Mac. No Linux, clique no rosto do Senpai no topo da tela.
2. Clique na engrenagem **Configurações**.
3. Em **Agente**, escolha o agente que você usa. A lista só mostra os agentes instalados no computador.
4. Escolha o **Modelo** e o **Esforço**. Se estiver em dúvida, deixe **Padrão**.
5. Clique em **Voltar**.

<Tela src="/img/telas/dot-agente-modelo.webp" legenda="Configurações do Dot: agente, modelo, esforço e quanto do limite de uso já foi usado." estreita />

## 2. Crie o projeto

1. Com o Dot aberto, aperte <kbd>N</kbd>. Outro caminho é **Trocar → Novo projeto**.
2. Deixe marcado **Criar algo novo**.
3. Em **Nome do sistema**, escreva `Reserva de salas`.
4. Clique em **Criar projeto**.

<Tela src="/img/telas/dot-novo-projeto.webp" legenda="Novo projeto no Dot: os dois pontos de partida e o nome do sistema." estreita />

## 3. Solte as fontes no Dot

1. Abra a pasta `fontes` do caso.
2. Selecione os arquivos de `01` a `05` e arraste-os até o Dot.
3. Quando o Dot disser **Solte para adicionar a Reserva de salas**, solte.

O Senpai copia os arquivos para o projeto, identifica o tipo de cada um e processa do mais forte para o mais fraco: enquanto um é desenhado, o seguinte já é lido. A animação mostra o arquivo atual e a etapa. Clique em **Continuar em segundo plano** (ou aperte <kbd>Esc</kbd>) para seguir trabalhando: o rosto do Dot mostra quantos itens faltam, um ✓ ao terminar ou um **!** se algo falhar.

:::tip Uma fonte por vez

O `README.md` do caso sugere processar uma fonte de cada vez, na ordem. Assim você confere o efeito de cada uma na arquitetura. Soltar todas juntas também funciona.

:::

## 4. Revise o desenho

Quando os documentos terminarem, a **Visão geral** do Dot mostra o próximo passo: *Revise o desenho C4 e marque "Desenho pronto" para gerar o backlog.*

1. Clique em **Abrir arquitetura**. A área de trabalho abre na aba **Arquitetura**.
2. Veja o diagrama de **Contexto** e o de **Contêineres**. Use **Editar desenho** se algo estiver errado.
3. Na aba **Features**, clique em **Avaliar dúvidas** para responder às perguntas que as fontes deixaram em aberto. Elas não bloqueiam o backlog.
4. Na aba **Requisitos e decisões**, revise as **sugestões pendentes**: para cada uma, clique em **Aplicar** ou **Descartar**. Sugestões pendentes bloqueiam o backlog.

Detalhes em [Arquitetura](../funcionalidades/arquitetura.md) e [Requisitos e decisões](../funcionalidades/requisitos-e-decisoes.md).

## 5. Gere o backlog

1. Na aba **Arquitetura**, clique em **Desenho pronto → Gerar backlog**.
2. O Senpai confere o desenho. Se houver algo que bloqueia, a aba **Features** mostra **Ainda não pode virar backlog** e o botão que resolve cada item.
3. Sem bloqueios, a geração começa. O painel mostra as features planejadas e quantas já estão prontas.

## 6. Aprove as features

1. Na aba **Features**, as features chegam **pendentes**.
2. Leia cada uma e clique em **Aprovar** ou **Rejeitar**. Para aprovar várias, use **Aprovar N**.
3. Aprovar uma feature gera as histórias dela e, para cada história, o plano de implementação.

Cada história ganha um selo de prontidão: **pronta p/ dev**, **pronta, c/ ressalvas**, **sem plano** ou **bloqueada**. Veja [Backlog](../funcionalidades/backlog.md).

## 7. Exporte o handoff

1. Na aba **Features**, clique em **Pacote de handoff**.
2. Escolha uma pasta.
3. O Senpai grava a pasta `senpai-handoff-` seguida do id do projeto, com especificações, critérios de aceite, contratos, ADRs e planos.

Abra a pasta da história de reserva em `specs/` e confira se ela traz o limite de três horas. Veja [Handoff](../funcionalidades/handoff.md).

## 8. Bônus: uma mudança de escopo

1. Solte a fonte `06-mudanca-check-in.md` no Dot.
2. Quando ela terminar, a aba **Features** mostra **A arquitetura mudou depois do backlog**.
3. Clique em **Reconciliar backlog**. O Senpai monta o plano de mudança: features e histórias novas, alteradas e obsoletas.
4. Desmarque o que não quiser e clique em **Aplicar**. O botão mostra quantos itens estão marcados.

As fontes `07` e `08` mostram um conflito de autoridade: uma ata tenta mudar o que uma norma exige, e a mudança vira sugestão em vez de entrar direto.
