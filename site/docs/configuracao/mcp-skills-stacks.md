---
sidebar_position: 2
title: MCP, skills e stacks
description: Ligar servidores MCP às conversas, levar skills ao handoff e definir a base técnica do projeto.
---

# MCP, skills e stacks

Três recursos estendem o que o Senpai sabe e entrega:

- **Servidores MCP** dão ao chat de Ideias acesso às ferramentas da empresa.
- **Skills** orientam o agente de código que vai implementar o handoff.
- **Stacks** dizem ao desenho quais tecnologias o sistema usa.

## Servidores MCP

Os servidores MCP ficam na aba **Ideias** de qualquer projeto, no botão **MCP**. O cadastro vale para o app todo, e cada conversa marca os servidores que usa. Funcionam com qualquer agente: quem fala com o servidor é o Senpai. Cada consulta abre uma conexão nova, então um servidor que depende de lembrar a consulta anterior (um navegador aberto, por exemplo) não funciona aqui.

### Adicionar um servidor

1. Na aba **Ideias**, clique em **MCP** e depois em **Adicionar servidor**.
2. Preencha **Nome**: minúsculas, números e hífen, até 32 caracteres.
3. Escolha o **Transporte**:
   - **HTTP:** informe a **URL do servidor MCP** e a **Autenticação**: *Sem autenticação*, *Login HTTP* ou *Token em variável de ambiente*.
   - **Local (stdio):** informe o **Executável**, os **Argumentos** (um por linha) e as **Variáveis de ambiente** (uma por linha, `NOME=valor`).
4. Clique em **Salvar servidor**.

Com **Login HTTP**, informe o método, a URL de login, os headers e o campo do token na resposta JSON. O botão **Testar login** confere antes de salvar.

### Testar e usar

Cada servidor da lista tem uma caixa para marcar na conversa, o estado e o botão **Testar**.

| Estado | Significa |
| --- | --- |
| **Não testado** | Ainda não foi testado. |
| **Testando…** | O teste está em andamento. |
| **Funcionando** | Respondeu, com o número de ferramentas e quando foi testado. |
| **Falhou** | Não respondeu no último teste. |

O botão **MCP** mostra um ponto colorido e quantos servidores estão marcados. Se um servidor marcado falhou no último teste, o Senpai avisa antes de enviar a mensagem.

### Consultar numa conversa

Quem chama o servidor é o Senpai. O agente só diz o que consultar e escreve a resposta. Há dois jeitos:

- **Escolher a ferramenta:** digite <kbd>/</kbd> na mensagem e escolha uma na lista. Depois diga o que você quer com ela e envie. O agente preenche os argumentos a partir do seu texto, e o Senpai faz a chamada. Se faltar uma informação obrigatória, ele diz qual e não chama nada.
- **Marcar o servidor:** com a caixa do servidor marcada, o agente decide se precisa consultar e quais ferramentas usar. O Senpai pode fazer mais de uma consulta antes da resposta.

Cada resposta mostra quantas consultas MCP usou. Abra a linha para ver o servidor, a ferramenta e os argumentos de cada uma.

### Permitir uma ação

Quando o servidor não informa que a ferramenta é só de leitura, o Senpai mostra os argumentos e espera a sua confirmação: **Permitir**, **Permitir nesta conversa** ou **Recusar**. Se você recusar, a ferramenta não é chamada.

### Mudar ou remover

Para mudar ou apagar um servidor, clique no ícone **Editar**. Lá ficam **Remover servidor** e **Salvar servidor**.

## Skills

Uma skill é um `SKILL.md` que orienta o agente de código. As skills são do projeto: não são processadas e não entram no desenho. Elas vão no pacote de handoff, em `.agents/skills/`.

1. Na aba **Documentos**, clique em **Adicionar fonte** e escolha **Skill de agente**.
2. Clique em **Adicionar skill**. Abre o modal **Skills do handoff**.
3. Cole o link do `SKILL.md` e clique em **Adicionar**, ou escolha um arquivo `.md` local.
4. Em **Vai para**, diga onde a skill vale: **Todo o projeto** ou um contêiner do C4.

A **Biblioteca** guarda as skills de todos os projetos, com os filtros **Todas**, **Neste projeto** e **Não usadas**.

Se você adicionar como fonte um arquivo que parece uma skill, o Senpai pergunta: **Registrar como skill** ou **Adicionar como fonte**.

## Stacks

Uma stack lista as camadas e as tecnologias do sistema. Uma stack marcada vira fonte de conhecimento e é processada.

:::tip Defina a stack antes de processar

Sem stack, a aba Documentos avisa: *defina as stacks antes de processar. Depois, cada mudança custa uma nova passada pelo agente.*

:::

Caminhos até as stacks:

- aba **Arquitetura** → **Base técnica** → **Stacks**, com **Biblioteca** e **Nova stack**;
- aba **Documentos** → faixa **Base técnica** → **Gerenciar**;
- **Adicionar fonte** → **Stack tecnológica** → **Registrar stack**.

No modal **Stacks tecnológicas**:

1. Clique em **Nova stack**.
2. Preencha **Nome**, **Descrição** e as linhas **Camada**, **Tecnologia**, **Versão** e **Observação**.
3. Salve e marque a stack no projeto.

Para reaproveitar stacks, use **Importar** (de um link, de um `.json` local ou de uma pasta) e **Exportar**.

Quando a base técnica muda depois do processamento, a Arquitetura mostra **Revisar e aplicar (N)**: requisitos, atributos e ADRs são revistos com a nova stack.
