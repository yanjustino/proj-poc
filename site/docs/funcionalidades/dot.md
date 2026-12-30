---
sidebar_position: 1
title: O Dot
description: O Senpai no topo da tela. Como abrir, recolher, navegar pelas seções, soltar arquivos e ler os avisos.
---

# O Dot

O Dot é o Senpai no topo da tela. Recolhido, ele fica fora do caminho. Aberto, mostra o projeto inteiro: documentos, requisitos, arquitetura, backlog e o próximo passo.

<Tela src="/img/telas/dot-visao-geral.webp" legenda="O Dot aberto na Visão geral do projeto." />

## Onde ele fica

| | Windows | Linux | Mac |
| --- | --- | --- | --- |
| **Recolhido** | O ícone do Senpai na **bandeja**, perto do relógio. A janela some. | Um notch de 260 × 40 px no centro do topo do monitor, sempre por cima das outras janelas. | O ícone do Senpai na **barra de menus**. A janela some. |
| **Para abrir** | Clique no ícone da bandeja. | Clique no rosto do Senpai. | Clique no ícone da barra de menus ou no ícone do **Dock**. |
| **Ao iniciar o app** | Já começa aberto. | Começa recolhido. | Já começa aberto. |

No Windows, o notch é uma opção. Veja [O notch no Windows](#o-notch-no-windows).

Aberto, o Dot tem 806 px de largura e cresce conforme o conteúdo, até o limite da tela.

### O notch no Windows

Até a 0.3.7, o Dot recolhido no Windows era uma barra preta no centro do topo do monitor, sempre por cima das outras janelas, e cobria as abas do navegador. Desde a 0.3.8 ele fica no ícone da bandeja e o topo da tela fica livre.

No Windows 11, o ícone novo costuma ficar escondido dentro da seta **^** da bandeja. Para deixá-lo sempre à vista, arraste-o da seta para a barra.

Para ter a barra preta de volta, abra a engrenagem **Configurações** do Dot e ligue **Notch no topo da tela**, no bloco **Na tela**. A troca vale na hora e continua valendo quando o Senpai é reaberto. Com o notch ligado, o Dot começa recolhido, abre pelo rosto ou pelo ícone da bandeja e volta recolhido da área de trabalho, como no Linux. A opção só existe no Windows.

## Abrir e recolher

- **Abrir:** clique no rosto. No Windows, clique no ícone da bandeja; no Mac, no ícone da barra de menus.
- **Recolher:** clique de novo no rosto ou no ícone da bandeja ou da barra de menus, ou aperte <kbd>Esc</kbd> na tela inicial do Dot. No Mac, o foco do teclado volta para o app que estava na frente.
- **Ir para a área de trabalho:** use qualquer botão com o ícone ↗, como **Abrir na área de trabalho**, no rodapé de cada seção.
- **Voltar da área de trabalho:** clique em **Recolher para o Dot**, o rosto com o texto *Senpai* no centro da barra de título. No Linux, o Dot volta recolhido. No Windows e no Mac, volta aberto; no Windows com o notch ligado, volta recolhido.
- **Minimizar a área de trabalho:** use o botão **–** na barra de título, ao lado do botão de maximizar. No Windows e no Linux, a janela vai para a barra de tarefas; no Windows, ela também volta pelo ícone da bandeja. No Mac, o Senpai se esconde, como no <kbd>⌘</kbd> <kbd>H</kbd>, e volta pelo ícone do Dock ou da barra de menus.

## O que o Dot aberto mostra

De cima para baixo:

1. **Cabeçalho.** O tipo e o nome do projeto, o botão **Trocar**, o botão **Chat**, a engrenagem **Configurações** e o botão **Adicionar arquivo**.
2. **Faixa de avisos.** Uma mensagem por vez: o que está processando, o que falhou ou o que precisa da sua decisão. Veja [os avisos](#os-avisos-no-topo).
3. **Seções do projeto.** Visão geral, Documentos, Requisitos e decisões, Arquitetura e Backlog.
4. **Resumo da seção**, com o botão de atualizar e o rodapé **Abrir na área de trabalho**.
5. **Pílula do mhl.** Mostra a versão do motor ou **Reconectando…**. O botão ao lado reconecta.

## As seções e os atalhos

Com o Dot aberto e um projeto escolhido, as teclas trocam de seção.

| Tecla | Seção | O que mostra |
| --- | --- | --- |
| <kbd>1</kbd> | **Visão geral** | As quatro etapas do projeto, o **Próximo passo** e o consumo. Veja [Visão geral](visao-geral.md). |
| <kbd>2</kbd> | **Documentos** | Quantos documentos foram processados, falharam, estão pendentes ou são referência, e a lista de arquivos. |
| <kbd>3</kbd> | **Requisitos e decisões** | Requisitos, atributos de qualidade, ADRs e contratos, com os avisos de revisão. |
| <kbd>4</kbd> | **Arquitetura** | Diagramas, elementos de contexto, contêineres e as **Dúvidas do desenho** sem resposta. |
| <kbd>5</kbd> | **Backlog** | O diagnóstico antes do backlog, ou os números de features e histórias depois dele. |
| <kbd>6</kbd> | **Chat** | O chat compacto do projeto. Veja [Chat e Ideias](chat-e-ideias.md). |

Outras teclas:

- <kbd>N</kbd> abre **Novo projeto**, mesmo sem projeto escolhido.
- <kbd>Esc</kbd> volta uma tela. Na tela inicial, recolhe o Dot.

Os atalhos não funcionam enquanto você digita num campo nem com a lista de projetos aberta. Não há atalho global: eles só valem com o Senpai em foco.

<Tela src="/img/telas/dot-arquitetura.webp" legenda="Seção Arquitetura: diagramas, contexto e contêineres. Foto de uma versão anterior: onde se lê Lacunas, hoje aparecem as Dúvidas do desenho." />

## Soltar arquivos

Arraste arquivos até o Dot, recolhido ou aberto, e solte. No Mac, abra o Dot antes de soltar.

1. Enquanto você arrasta, o Dot diz **Solte para adicionar a** e o nome do projeto. Sem projeto escolhido, diz **Solte e escolha o projeto em seguida**.
2. Depois de soltar, uma animação mostra o arquivo, a posição na fila, a etapa e o tempo.
3. Clique em **Continuar em segundo plano**, ou aperte <kbd>Esc</kbd>, para fechar a animação. O processamento continua.

Os arquivos aceitos e o que acontece com cada um estão em [Documentos](documentos.md#formatos-aceitos). Soltar arquivos na área de trabalho não tem efeito: use o Dot ou o botão **Adicionar fonte**.

### Adicionar arquivo

O botão **Adicionar arquivo** abre a galeria **De onde vem o contexto?**, com os tipos de fonte em três grupos: *O negócio*, *O sistema* e *O agente*. Cada tipo diz por que ajuda, como preparar e os formatos aceitos.

- Arquivos entram como se tivessem sido soltos.
- **Colar texto** e **Escrever** abrem um formulário no próprio Dot, com **Apenas registrar** e **Registrar e processar**.
- Link, repositório, skill e stack abrem a aba **Documentos** na área de trabalho.

## O indicador ao lado do rosto

Com o Dot recolhido, o indicador acompanha a fila de todos os projetos.

| Indicador | Significa |
| --- | --- |
| Círculo girando, com um número | A fila está trabalhando. O número diz quantos itens faltam. |
| ✓ | A fila terminou. Some depois de 6 segundos. |
| **!** | Um processamento falhou. Fica até você abrir o Dot. |

No Mac, o indicador aparece ao lado do ícone da barra de menus. Lá, o **!** também avisa quando a conexão com o mhl caiu. Passe o ponteiro sobre o ícone para ler o estado.

No Windows sem o notch, o estado aparece só no texto do ponteiro sobre o ícone da bandeja: o que está processando, se um processamento falhou e se a conexão com o mhl caiu.

## Os avisos no topo

A faixa de avisos mostra uma coisa por vez, da mais urgente para a menos urgente.

| Aviso | Botões |
| --- | --- |
| Fechar com trabalho em andamento | **Fechar mesmo assim** e **Cancelar** |
| Arquivos soltos sem projeto: *N arquivos aguardam um projeto* | **Adicionar a** (projeto), **Novo projeto** e **Cancelar** |
| Arquivo repetido: *(arquivo) já está no projeto.* | **Adicionar mesmo assim** e **Ignorar** |
| Processando: arquivo, etapa e quantos estão na fila | |
| Resultado: **Concluído**, **Falhou**, **Parcial**, **Cancelado** ou **Interrompido** | **Tentar de novo**, em falha e parcial |

<Tela src="/img/telas/dot-aviso-repetido.webp" legenda="Um arquivo com o mesmo nome de outro espera a sua decisão, para não pagar o processamento duas vezes." />

<Tela src="/img/telas/dot-aviso-falhou.webp" legenda="Uma falha traz o botão Tentar de novo." />

:::tip Por que o arquivo repetido pergunta

Processar de novo gasta tokens. Adicione um arquivo repetido só se for uma versão nova do documento.

:::

## Trocar de projeto

1. Clique em **Trocar**, ao lado do nome do projeto.
2. Busque em **Buscar projeto** ou clique no projeto da lista.
3. No fim da lista, **Novo projeto** cria outro.

Para excluir um projeto, passe o ponteiro sobre ele na lista e clique na lixeira. É preciso digitar o nome do projeto para confirmar. Com trabalho em andamento, a exclusão espera terminar.

<Tela src="/img/telas/dot-trocar-projeto.webp" legenda="A lista de projetos do Dot." estreita />

## Fechar o app

O botão **Fechar app** fica no canto direito do Dot aberto e da área de trabalho. Se houver documentos, gerações ou chat em andamento, ou edições não salvas, ele diz o que seria perdido e pergunta antes. Sem nada em andamento, fecha direto. Fechar o Senpai encerra o mhl junto.
