---
sidebar_position: 2
title: Novidades
description: O que mudou no Senpai 0.3.16 e nas versões anteriores da série 0.3.
---

# Novidades

## 0.3.16

*30/12/2026. Windows, Mac e Linux.*

A versão lê os links que você escreve nas Ideias e troca o relógio da tela de geração por informação. Tem tudo da 0.3.15.

### Links nas Ideias

Escreva um link na mensagem e o Senpai abre a página e entrega o texto ao agente. Funciona com qualquer agente e lê páginas, texto e PDF. O texto fica guardado na conversa, para as próximas perguntas e para o resumo. Um endereço da rede interna só abre com a sua confirmação. Veja [Usar um link](../funcionalidades/chat-e-ideias.md#usar-um-link).

### A tela de geração diz o que está acontecendo

Durante uma geração do backlog, a tela mostra o seu pedido, a etapa em curso e o que o agente recebeu. Com duas ou mais gerações parecidas no projeto, ela diz também quanto elas levaram. Veja [Enquanto o agente trabalha](../funcionalidades/backlog.md#enquanto-o-agente-trabalha).

### Correção

- Na 0.3.15, a tela de geração não mostrava a linha de andamento nem o aviso de conexão perdida com o Codex. Os dois voltaram a aparecer.

## 0.3.15

*29/12/2026. Windows, Mac e Linux.*

A versão cuida do que acontece depois que você responde às dúvidas e deixa você escolher quem conduz uma conversa nas Ideias. Tem tudo da 0.3.14.

### As respostas são conferidas antes de aplicar

Ao clicar em **Aplicar respostas**, o agente procura respostas que se contradizem. Se achar, nada é aplicado: a tela mostra as respostas envolvidas e o motivo, e você muda uma delas ou confirma que valem juntas. Veja [Aplicar as respostas](../funcionalidades/backlog.md#aplicar-as-respostas).

### A resposta que não fechou a dúvida

Se o documento de respostas foi processado e a pergunta continuou aberta, ela volta marcada como **Respondida, mas não absorvida**, com o motivo quando o processamento o informa. Antes, ela reaparecia sem explicação.

### De onde veio cada pergunta

O documento *Respostas às dúvidas* agora traz, junto de cada resposta, o documento de origem, o trecho e por que a dúvida foi levantada.

### O desenho sem lista de lacunas

O botão **N lacunas** saiu da aba Arquitetura. Um contêiner sem tecnologia ou uma relação sem protocolo vira uma pergunta em **Avaliar dúvidas**, e ela some quando o campo é preenchido.

### Ideias: conversa aberta ou com perguntas

Cada conversa tem dois modos. Em **Aberta**, você conduz e o agente responde ao que você pedir. Em **Com perguntas**, o agente conduz até o assunto ficar claro. Se ele parar cedo demais, **Continuar perguntando** pede a próxima pergunta. Veja [Quem conduz a conversa](../funcionalidades/chat-e-ideias.md#quem-conduz-a-conversa).

### O backlog continua de onde parou

Uma geração de backlog interrompida segue do roteiro já gravado, sem refazer os lotes que já estavam completos. O roteiro só é refeito se os requisitos, os atributos, as decisões, o desenho, o DER ou a evolução mudarem, ou se você pedir uma mudança.

### Instalador para Windows

Além do zip, o Windows tem um instalador. Ele não pede administrador, cria o atalho no menu Iniciar e pode ser removido pelas Configurações do Windows. Veja [Instalação](../comecar/instalacao.md).

### Outras melhorias

- Numa sugestão em conflito, o aviso mostra o texto de quando ela foi criada e o de hoje no projeto.
- No editor do desenho, as tabelas viram cartões quando falta largura. Clique num cartão para abrir os campos.
- Quando a conexão com o Codex cai durante uma geração, a tela avisa e mostra a tentativa em curso. Cada tentativa pode levar até 30 minutos; antes, o limite era de 10.

## 0.3.14

*28/12/2026. Windows, Mac e Linux.*

A versão traz a avaliação das dúvidas em aberto antes de gerar o backlog. Tem tudo da 0.3.13.

### Avaliar as dúvidas, uma por vez

O diagnóstico da aba Features ganhou a linha **Dúvidas em aberto**, com o botão **Avaliar dúvidas**. Cada dúvida aparece num cartão com três saídas: **Responder**, **Seguir sem resposta** e **Não é uma dúvida**. **Aplicar respostas** junta as respostas num documento do projeto, e o processamento de sempre fecha as dúvidas e atualiza requisitos, atributos e desenho. Veja [Avaliar as dúvidas em aberto](../funcionalidades/backlog.md#avaliar-as-dúvidas-em-aberto).

### Sim e Não com um clique

Na dúvida que pede só um sim ou um não, **Responder** mostra os botões **Sim** e **Não**. A caixa de texto fica para um complemento, se houver.

### O impacto de avançar sem a resposta

Cada dúvida pode levar um impacto: baixo, médio, alto ou crítico. **Seguir sem resposta** só é guardado com o impacto marcado.

### O contexto da dúvida no cartão

**Ver contexto** mostra, sem sair da tela, por que o agente levantou a dúvida, o trecho do documento e o que o projeto já diz dos itens citados.

### Panorama

O botão **Panorama** mostra em números como estão a descoberta e o refinamento: as dúvidas em aberto depois de cada documento, onde elas estão, a exposição por impacto e as histórias por prontidão.

### Correções

- Um documento que responde várias perguntas da mesma seção agora fecha todas. Antes, a segunda em diante podia ser recusada.
- Na aba Arquitetura, o cabeçalho e as abas não são mais cortados quando há sugestões pendentes.

## 0.3.13

*28/12/2026. Windows, Mac e Linux.*

A versão muda o jeito de o agente perguntar na aba Ideias. Tem tudo da 0.3.12.

### A pergunta do agente como formulário

Quando o agente faz uma pergunta, ela aparece num cartão: as respostas sugeridas para marcar, um campo para outra resposta ou um complemento, e o botão **Responder**. O cartão mostra em poucas palavras o que a pergunta esclarece. A caixa da mensagem continua valendo. Veja [Responder a uma pergunta](../funcionalidades/chat-e-ideias.md#responder-a-uma-pergunta).

### Duas saídas para o ciclo de perguntas

Todo formulário aberto tem **Decida você**, em que o agente escolhe a resposta mais plausível e a registra como hipótese, e **Chega de perguntas, resumir**, que gera o resumo da conversa na hora.

### Perguntas só sobre o assunto da conversa

O agente pergunta só sobre o assunto de cada conversa, o mínimo para ele ficar claro, e para quando estiver claro. Um projeto pode ter conversas de assuntos diferentes, e cada uma segue o seu.

## 0.3.12

*25/12/2026. Windows, Mac e Linux.*

A versão leva os servidores MCP da empresa para as conversas da aba Ideias. O motor passa a ser o mhl v3.12.1. Tem tudo da 0.3.11.

### Servidores MCP com qualquer agente

As conversas das Ideias consultam servidores MCP locais (stdio) e remotos (HTTP) com Codex, Claude, Devin, Antigravity ou Copilot. Quem chama o servidor é o Senpai, pelo motor mhl, e não o agente. Por isso o cadastro é um só e vale para todos.

Digite <kbd>/</kbd> para escolher uma ferramenta, ou marque um servidor para o agente decidir o que consultar. Uma ferramenta que pode alterar dados só roda depois que você permite. Veja [Consultar numa conversa](../configuracao/mcp-skills-stacks.md#consultar-numa-conversa).

### A mensagem das Ideias num cartão

A caixa da mensagem virou um cartão, com uma faixa que mostra o que o agente consulta: documentos, código (numa evolução) e servidores MCP. Veja [Ideias](../funcionalidades/chat-e-ideias.md#ideias).

### A barra de tarefas do Windows fica à vista

A área de trabalho agora abre maximizada no Windows, sem cobrir a barra de tarefas. No Mac e no Linux, ela continua em tela cheia.

### Python no pacote do Linux

O pacote do Linux impedia que servidores MCP em Python abrissem. Na 0.3.12 eles abrem.

## 0.3.11

*23/12/2026. Windows, Mac e Linux.*

A versão deixa mais claras as sugestões do desenho. O motor continua o mhl v3.11.0. Tem tudo da 0.3.10.

### Quem protege cada elemento

Numa visão de componentes, o cartão de sugestão mostrava só **Desenho** e *Veio de fonte de autoridade institucional*. Agora mostra o nome do elemento e **Protegido por** (documento), com o nível de autoridade. Isso vale também para as sugestões que já estavam no projeto.

### Remoções de um mesmo pedido num cartão

Quando um documento pede para remover vários itens protegidos pelo mesmo motivo, as remoções aparecem num cartão só, como **Remove 3 elementos**. O motivo aparece uma vez, e cada item vem numa linha. **Aplicar as 3** e **Descartar as 3** resolvem todas, e o **Descartar** de uma linha mantém só aquele item. Veja [Sugestões](../funcionalidades/requisitos-e-decisoes.md#sugestões).

## 0.3.10

*23/12/2026. Windows, Mac e Linux.*

A versão deixa mais curto o processamento de vários documentos. O motor continua o mhl v3.11.0. Tem tudo da 0.3.9.

### Documentos em duas faixas

Antes, cada documento passava pela leitura e depois pelas decisões e pelo desenho, um depois do outro. Agora, quando dois ou mais documentos novos entram juntos, eles vão em duas faixas: enquanto as decisões e o desenho de um documento rodam, a leitura do seguinte já roda ao lado. Cada documento continua sendo desenhado logo depois da própria leitura, então o agente recebe os mesmos pedidos de antes, e só o tempo muda. Num teste com 9 documentos e o Codex, o processamento ficou 25% mais curto.

Um documento sozinho, uma anotação e o **Processar de novo** continuam como antes. Veja [Vários documentos juntos](../funcionalidades/documentos.md#vários-documentos-juntos).

### O andamento na tela

Durante o lote, a aba Documentos mostra duas linhas em processamento: a do documento em leitura, com *Requisitos e atributos de qualidade*, e a do documento em desenho, com *Decisões e desenho C4*. Cada uma conta o próprio tempo. Cada documento vira **Processada** assim que termina, sem esperar os outros. O aviso da aba Arquitetura e o Dot dizem os dois documentos.

## 0.3.9

*Windows: 22/12/2026. Mac e Linux: 23/12/2026.*

A versão troca o motor mhl da v3.8.0 para a v3.11.0. O motor novo lê os workflows mais rápido e, nos testes, deu os mesmos resultados do anterior. O rodapé do Dot passa a mostrar **mhl v3.11.0**. Tem tudo da 0.3.8.

No Windows, nada muda nas telas. O Mac e o Linux pulam da 0.3.7 para a 0.3.9 e ganham o botão **–** da 0.3.8, que minimiza a área de trabalho. No Mac ele esconde o Senpai, que volta pelo Dock ou pelo ícone na barra de menus. No Linux a janela vai para a barra de tarefas. O resto da 0.3.8 vale só no Windows.

## 0.3.8

*22/12/2026. Só Windows. No Mac e no Linux, o botão **–** chegou com a 0.3.9.*

A versão resolve três queixas de quem usa o Senpai no Windows.

### O topo da tela fica livre

O Dot recolhido não fica mais como uma barra preta no topo da tela, que cobria as abas do navegador. Ele fica no ícone do Senpai na bandeja, perto do relógio, como já era na barra de menus do Mac. Um clique no ícone abre o Dot, que também já começa aberto quando o app inicia.

No Windows 11, o ícone novo costuma ficar escondido dentro da seta **^** da bandeja. Para deixá-lo sempre à vista, arraste-o da seta para a barra.

Quem prefere a barra preta liga **Notch no topo da tela** nas Configurações do Dot. A troca vale na hora e continua valendo quando o Senpai é reaberto. Veja [O Dot](../funcionalidades/dot.md#o-notch-no-windows).

### O seletor de arquivos na frente do Dot

Ao adicionar um arquivo ou escolher uma pasta, o Dot cobria metade do seletor, inclusive o botão de confirmar. Agora o seletor e os avisos do Senpai abrem inteiros, na frente do Dot.

### Minimizar a área de trabalho

A barra da área de trabalho ganhou o botão **–**, ao lado do botão de maximizar. A janela vai para a barra de tarefas e volta em tela cheia pelo botão dela ou pelo ícone do Senpai na bandeja.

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
