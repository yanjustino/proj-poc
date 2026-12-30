---
sidebar_position: 5
title: Arquitetura (hub C4)
description: Diagramas C4, mapa de contextos, DER, edição do desenho e o botão Desenho pronto.
---

# Arquitetura (hub C4)

A aba **Arquitetura** reúne o desenho do sistema. Ele nasce das fontes e muda a cada documento processado. Quando você o considera revisado, marca **Desenho pronto** e o backlog é gerado a partir dele.

## A barra do topo

Da esquerda para a direita:

- a **prontidão** do desenho;
- o atalho para **Documentos**, com quantas fontes foram processadas;
- **Reprocessar desenhos**;
- **Desenho pronto → Gerar backlog**.

Abaixo da barra podem aparecer:

- **Documentos aguardando processamento**, com **Revisar em Documentos** e **Processar (N)**.
- **Mudanças na arquitetura**: o mapa de contextos, o DER, as visões dinâmicas ou o backlog *ainda não gerados* ou *desatualizados*, com **Atualizar tudo (N)**.
- **Base técnica**: as stacks do projeto, com **Gerenciar** ou **Revisar e aplicar (N)**.

## As visões

| Grupo | Visões |
| --- | --- |
| **Estratégico** | **Contexto** e **Mapa de contextos** |
| **Estrutura** | **Contêineres** (visão geral e recortes) e **Componentes** |
| **Operação** | **Implantação** |
| **Dados** | **DER** |

As visões dinâmicas não ficam aqui: cada uma mora no requisito funcional dela, em [Requisitos e decisões](requisitos-e-decisoes.md#visões-dinâmicas).

Num projeto de evolução, a alternância **AS-IS / TO-BE** mostra o sistema de hoje e o sistema depois da mudança.

<Tela src="/img/telas/dot-arquitetura.webp" legenda="O resumo da Arquitetura no Dot: diagramas, contexto e contêineres. Foto de uma versão anterior: onde se lê Lacunas, hoje aparecem as Dúvidas do desenho." />

### Navegar no diagrama

- **−** e **+** mudam o zoom, **Ajustar** encaixa o desenho e **⤢** expande. <kbd>Esc</kbd> fecha a visão expandida.
- <kbd>Ctrl</kbd> ou <kbd>⌘</kbd> mais a roda do mouse amplia no ponto do cursor.
- Arraste para mover o desenho. Um duplo clique amplia no ponto clicado.

## DER e mapa de contextos

O **DER** (modelo de dados) e o **Mapa de contextos** são gerados à parte.

| | DER | Mapa de contextos |
| --- | --- | --- |
| **Ainda não existe** | **Gerar DER** | **Gerar mapa** |
| **Depois** | **Regerar DER**, **Editar DER** | **Regerar mapa**, **Editar mapa** |
| **Extra** | **Exportar DBML**, no nível físico | |

O selo **Desatualizado** aparece quando o desenho mudou depois da geração. Ao regerar, o que você editou fica como está: se a nova geração quiser mudar algo seu, isso vira uma sugestão.

Ao terminar um lote de documentos, o Senpai gera sozinho o que ainda não existe e regera o que ficou desatualizado. Se já houver backlog, ele monta o plano de reconciliação e para para você revisar. Veja [Reconciliar o backlog](backlog.md#reconciliar-o-backlog).

:::note O DER está protegido

Se o agente devolver um DER vazio, o Senpai mantém o DER que já existe e avisa da falha.

:::

## Editar o desenho

1. Clique em **Editar desenho**. Abre a aba **Editar desenho C4**.
2. Escolha a visão: Contexto, Contêineres, Lacunas ou uma visão detalhada.
3. Alterne entre **Editar** e **Prévia**.
4. Nas seções, como **Sistema em escopo**, **Pessoas e sistemas externos**, **Relações** e **Elementos**, use **Adicionar** e a lixeira.
5. Clique em **Salvar alterações**.

Outros recursos do editor:

- **Travado:** marque num item para que fontes novas só *sugiram* mudanças nele.
- **Detalhar:** cria um diagrama de componentes ou de contêineres a partir de um elemento. **Remover visão** apaga um.
- **Cartões:** quando falta largura, as linhas das tabelas viram cartões recolhidos. Clique num deles para abrir.
- Ao sair sem salvar, o Senpai pergunta **Descartar as alterações?**.

Edições manuais também nascem do chat, no modo Agente. Veja [Chat e Ideias](chat-e-ideias.md#modo-agente).

## O que falta decidir no desenho

O desenho não tem uma lista de lacunas. Quando nenhum documento define a tecnologia de um contêiner ou o protocolo de uma relação, o campo fica vazio, e o vazio vira uma pergunta em [Avaliar as dúvidas em aberto](backlog.md#avaliar-as-dúvidas-em-aberto), na aba Features.

A pergunta some quando o campo é preenchido: por uma resposta sua, por um documento novo ou pelo editor. Ela não bloqueia o backlog.

## Avisos e prontidão

O painel abaixo do diagrama diz o que falta:

- **N pendências antes do backlog.** Cada linha diz onde resolver e traz o botão: **Abrir Documentos**, **Editar desenho**, **Revisar**, **Abrir decisões** ou **Abrir a Evolução**.
- **Pronto para virar backlog · N avisos de conformidade C4.** Cada aviso tem **Corrigir**, que abre o editor no campo certo.
- **Pronto para virar backlog.**
- **Desenho pronto desde** (data) **— o backlog nasce dele.**

As sugestões do desenho, do DER e do mapa ficam no painel **Sugestões**, abaixo do diagrama. Cada cartão diz o elemento e o documento que o protege, e as remoções de um mesmo pedido ficam num cartão só. As de requisitos, atributos e ADRs ficam em [Requisitos e decisões](requisitos-e-decisoes.md#sugestões).

## Reprocessar desenhos

**Reprocessar desenhos** passa de novo as fontes já processadas pelo desenho C4, uma chamada por fonte. Requisitos, atributos e ADRs não são refeitos, e as edições manuais ficam.

## Desenho pronto → Gerar backlog

1. Clique em **Desenho pronto → Gerar backlog**.
2. O Senpai confere o desenho (*Conferindo o desenho…*).
3. Sem bloqueios, ele marca o desenho como pronto, gera as features e abre a aba **Features**. Depois disso, o botão vira **Abrir as features**.

O que impede o desenho de ficar pronto:

- documentos não processados ou interrompidos;
- sugestões pendentes;
- sistema sem nome;
- desenho sem contêiner;
- numa evolução sem repositório processado, ou com a [Evolução](evolucao.md) incompleta;
- nenhuma ADR.
