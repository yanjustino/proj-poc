---
sidebar_position: 9
title: Chat e Ideias
description: Conversar com o projeto, pedir mudanças no modo Agente e transformar conversas em documentos.
---

# Chat e Ideias

O Senpai tem dois chats. O **Chat** conversa sobre o projeto e pode mudar itens do desenho e do backlog. A aba **Ideias** é para explorar o problema e transformar respostas em documentos.

| | Chat | Ideias |
| --- | --- | --- |
| **Onde** | Dot (tecla <kbd>6</kbd> ou botão **Chat**) e painel lateral da área de trabalho | Aba **Ideias** do projeto |
| **Para quê** | Perguntar sobre as fontes, a arquitetura e o backlog; pedir mudanças | Explorar o problema; escrever documentos |
| **Muda o projeto?** | Só no modo Agente, e só depois que você aplica | Só quando você envia algo para Documentos |
| **Conversas** | Uma por projeto | Várias, com lista |
| **Agente e modelo** | Os do app | Os do app, ou outros só para a conversa |
| **Servidores MCP** | Não | Sim |
| **Links na mensagem** | Não são abertos | O Senpai lê a página |

## Chat

<Tela src="/img/telas/dot-agente-modelo.webp" legenda="O chat usa o agente, o modelo e o esforço escolhidos nas configurações." estreita />

### No Dot

Aperte <kbd>6</kbd> ou clique em **Chat** no cabeçalho do Dot. É uma versão compacta: só o modo **Conversa**, em que o agente só lê e não altera nada.

O chip acima do campo mostra o agente e o modelo. Clique nele para trocar. O botão **Abrir Ideias na área de trabalho** leva à aba Ideias.

### Na área de trabalho

Clique em **Chat** na barra de título. O painel abre ao lado do projeto e lembra a largura.

- <kbd>Enter</kbd> envia. <kbd>Shift</kbd> + <kbd>Enter</kbd> quebra a linha.
- Cada resposta tem **Copiar**, que copia em Markdown, e mostra quem respondeu, por exemplo *Claude · (modelo)*.
- **Nova conversa** começa do zero. Os artefatos do projeto são preservados.

O Dot e o painel lateral compartilham a mesma conversa.

### Modo Conversa

*Perguntas sobre o projeto; o agente só lê.* O agente vê a lista de arquivos do projeto (fontes, artefatos) e as últimas 20 mensagens. Numa evolução, ele também recebe o estado da evolução e lê o código dos repositórios que vieram de uma pasta, citando arquivo:linha.

### Modo Agente

O modo **Agente** só existe no painel lateral e precisa de um desenho C4 ou de um backlog.

1. Escolha **Agente** no seletor de modo.
2. Digite <kbd>@</kbd> para citar um diagrama, um documento, um item (como `FR-011` ou `CO-004`) ou um item do backlog. O primeiro @ é o que muda.
3. Escreva o que deve mudar e envie.

O resultado depende do que você citou:

- **Diagrama ou documento:** o agente devolve uma proposta com **Ver prévia**, **Aplicar**, **Ajustar** e **Descartar**. Aplicada, ela é gravada como edição manual.
- **Item do backlog:** o item é regerado com o seu pedido. Acompanhe na aba Features.

O botão **Pedir mudança**, em Requisitos e decisões e nas features, abre o chat já no modo Agente com o item citado.

## Ideias

A aba **Ideias** guarda várias conversas por projeto, na lista **Conversas**.

1. Escreva na caixa da mensagem e envie.
2. Use **Anexar arquivos** para mandar arquivos à conversa. Os formatos são os de Documentos, mais .csv.
3. Use **MCP** para marcar os servidores que a conversa pode consultar, ou digite <kbd>/</kbd> para escolher uma ferramenta. Veja [Consultar numa conversa](../configuracao/mcp-skills-stacks.md#consultar-numa-conversa).
4. Use **Agente e modelo** para escolher outro agente só nesta conversa, ou **Usar padrão do app**.

A faixa acima da mensagem mostra o que o agente consulta: os documentos, o código (numa evolução) e os servidores MCP. Clique num item para abrir a aba ou o painel dele. O selo **Somente leitura** lembra que o agente só lê o projeto.

### Quem conduz a conversa

O assunto é livre. O que você escolhe é quem conduz:

| Modo | Como funciona |
| --- | --- |
| **Aberta** | Você conduz. O agente responde ao que você pedir. |
| **Com perguntas** | O agente conduz. Ele pergunta até o assunto ficar claro. |

Uma conversa nova começa em **Aberta**. Dá para trocar no meio: a troca vale a partir da próxima mensagem.

No modo **Com perguntas**, quando o agente para de perguntar, o botão **Continuar perguntando** pede a próxima pergunta sobre o que ele ainda está supondo.

### Responder a uma pergunta

Quando o agente faz uma pergunta, ela aparece num cartão no fim da resposta, com o que ela esclarece escrito acima.

1. Marque uma das respostas sugeridas. Algumas perguntas aceitam mais de uma.
2. Se nenhuma servir, ou para completar, escreva no campo **Outra resposta, ou um complemento…**.
3. Clique em **Responder**.

A caixa da mensagem continua valendo: você pode ignorar o cartão e escrever como sempre. Só o cartão da última resposta aceita marcação; os anteriores mostram o que você escolheu. A resposta do cartão vai sozinha, sem os anexos nem a ferramenta escolhida no <kbd>/</kbd>, que ficam para a próxima mensagem escrita.

Para encerrar as perguntas, o cartão tem duas saídas:

- **Decida você**: o agente escolhe a resposta mais plausível, registra como hipótese e segue.
- **Chega de perguntas, resumir**: gera o resumo da conversa, igual ao botão **Resumir**.

No modo **Com perguntas**, o agente pergunta só sobre o assunto da conversa e para quando ele estiver claro. Não há um número fixo de perguntas.

### Usar um link

Escreva o link na mensagem, com `http://` ou `https://`. O Senpai abre a página antes de chamar o agente e entrega o texto junto com o seu pedido. Lê páginas, texto e PDF, e funciona com qualquer agente.

Abaixo da resposta, uma linha diz o que foi lido, por exemplo **2 links lidos · 1 link não abriu**. Clique nela para ver os endereços e o motivo do que não abriu.

O texto fica guardado na conversa. Nas perguntas seguintes, não precisa repetir o link.

- **Rede interna:** antes de abrir um endereço da rede da empresa ou do seu computador, o Senpai pergunta. Escolha **Permitir**, **Permitir nesta conversa** ou **Recusar**. O texto da página é enviado ao agente.
- **Limite:** até 5 links por mensagem. De uma página longa, o agente recebe o começo e pode consultar o resto no arquivo guardado.
- **Login:** o Senpai não usa os seus acessos do navegador. Uma página com login não abre, ou traz só o texto da tela de entrada. Nesse caso, anexe o conteúdo como arquivo.
- **Ferramenta MCP:** com uma ferramenta escolhida no <kbd>/</kbd>, o Senpai não abre o link. Ele vai para a ferramenta.

O link não vira uma fonte do projeto. Para isso, adicione a página em [Documentos](documentos.md) ou use **Enviar para Documentos** na resposta.

### Enviar para Documentos

Cada resposta tem **Enviar para Documentos**. **Resumir conversa** gera um resumo em Markdown da conversa inteira, também para Documentos.

1. Clique em **Enviar para Documentos**. O formulário abre preenchido.
2. Revise o título e o conteúdo.
3. Clique em **Registrar e processar**, ou em **Apenas registrar** para processar depois.

Num projeto de evolução, o formulário pergunta **O que é este texto?**:

- **Descreve a mudança**: entra na lista do que vai mudar.
- **Só referência**: fica em Documentos para o chat consultar, fora da lista da mudança e do desenho. O botão vira **Guardar como referência**.

Uma das duas respostas é obrigatória.

:::tip Descrever a mudança conversando

Numa evolução, a etapa **A mudança** tem o botão **Descrever conversando**. Ele abre em Ideias a conversa *Descrever a mudança*, já com o pedido escrito. O resumo dela vira a descrição da mudança. Veja [Evolução](evolucao.md#2-a-mudança).

:::
