---
sidebar_position: 2
title: Projetos
description: Criar, abrir, trocar, importar, exportar e excluir projetos no Senpai.
---

# Projetos

Cada sistema que você desenha é um projeto. O Senpai guarda vários projetos e troca entre eles num clique.

## Os dois pontos de partida

| | Criar algo novo | Evoluir um sistema existente |
| --- | --- | --- |
| **Para quê** | Um sistema que ainda não existe. | Uma mudança num sistema que já está no ar. |
| **De onde vem o desenho** | Das fontes que você adicionar. | Do código atual (AS-IS) mais as fontes da mudança (TO-BE). |
| **O que a criação pede** | O nome do sistema. | O nome e ao menos um repositório do sistema atual. |
| **Onde o projeto abre** | Na aba Arquitetura ou Documentos. | Na aba [Evolução](evolucao.md). |

O tipo é escolhido na criação e não muda depois. Para entender o caminho de uma evolução de ponta a ponta, veja [Evoluir um sistema existente](../comecar/evoluir-um-sistema.md).

## Criar pelo Dot

1. Com o Dot aberto, aperte <kbd>N</kbd>. Também dá para usar **Trocar → Novo projeto**.
2. Escolha **Criar algo novo** ou **Evoluir um sistema existente**. As setas do teclado alternam entre os dois.
3. Preencha **Nome do sistema**.
4. Numa evolução, informe os **Repositórios da solução atual**: cole o link (https ou SSH) e clique em **Adicionar**, ou use **Pasta local…**.
5. Clique em **Criar projeto** ou aperte <kbd>Enter</kbd>.

<Tela src="/img/telas/dot-novo-projeto.webp" legenda="Novo projeto no Dot." estreita />

:::caution Numa evolução, a leitura do código começa na hora

Ao criar, o agente começa a ler o código em segundo plano. Leva alguns minutos e consome tokens. Só arquivos versionados entram, sem segredos. Repositórios privados usam o acesso do git desta máquina: não cole tokens no link.

:::

Se a leitura de um repositório falhar, o projeto é criado mesmo assim. Na aba Evolução dá para ler o repositório de novo.

## Criar pela área de trabalho

Na barra lateral **Projetos**, clique em **+** (**Novo projeto**). O modal tem duas etapas:

1. **Ponto de partida:** os mesmos dois tipos. Clique em **Continuar →**.
2. **Detalhes:** o nome e, numa evolução, os repositórios. Clique em **Criar**.

## A área de trabalho

A área de trabalho abre em tela cheia. No Windows, abre maximizada, e a barra de tarefas continua à vista. À esquerda fica a barra **Projetos**, com a busca **Buscar projeto** e os ícones **Novo projeto**, **Abrir projeto…**, **Abrir pasta do projeto…** e **Importar projeto…**.

Cada projeto abre numa aba. Dentro dele, as abas são:

| Aba | Para quê |
| --- | --- |
| **Início** | Etapas, próximo passo, métricas e consumo. Veja [Visão geral](visao-geral.md). |
| **Evolução** | Só em evolução. Veja [Evolução](evolucao.md). |
| **Ideias** | Conversas com o agente. Veja [Chat e Ideias](chat-e-ideias.md). |
| **Documentos** | As fontes do projeto. Veja [Documentos](documentos.md). |
| **Arquitetura** | O hub C4. Veja [Arquitetura](arquitetura.md). |
| **Requisitos e decisões** | Requisitos, atributos, ADRs e contratos. Veja [Requisitos e decisões](requisitos-e-decisoes.md). |
| **Features** | O backlog. Veja [Backlog](backlog.md). |
| **Logs** | Execuções, tokens e custo. Veja [Logs e custos](logs-e-custos.md). |
| **Compartilhar** | Exportar o projeto e versionar em Git. Veja [Dados e Git](../configuracao/dados-e-git.md). |

Clique com o botão direito numa aba para **Fechar**, **Fechar outras**, **Fechar à direita** ou **Fechar todas**. O atalho <kbd>⌘K</kbd> <kbd>⌘W</kbd> (Mac) ou <kbd>Ctrl+K</kbd> <kbd>Ctrl+W</kbd> (Windows e Linux) fecha todas.

O app sempre abre na página de boas-vindas, com **Começar** e **Recentes**. As abas abertas não são lembradas entre sessões.

## Abrir, importar e exportar

**Abrir projeto.** Lista os projetos desta máquina em **Recentes** e **Outros projetos**. Use <kbd>↑</kbd> <kbd>↓</kbd> e <kbd>Enter</kbd>.

**Abrir pasta.** Escolha a pasta versionada de um projeto. Se o projeto não existe nesta máquina, ele é recriado a partir da pasta.

**Importar projeto.** Duas formas:

- **Repositório:** informe o link e a branch, e clique em **Clonar e abrir**.
- **Pacote .zip:** escolha um pacote gerado por **Exportar projeto**.

Se o projeto importado já existe, ele entra como cópia.

**Exportar projeto.** Na aba **Compartilhar**, clique em **Exportar projeto**. O .zip leva o projeto inteiro: fontes, artefatos, backlog, histórico, logs e o pacote de handoff.

:::warning O pacote exportado leva os prompts

O .zip leva também o texto dos prompts enviados aos agentes. Trate o arquivo com o mesmo cuidado do projeto.

:::

## Excluir

Pelo Dot: **Trocar**, passe o ponteiro sobre o projeto e clique na lixeira. Pela área de trabalho: clique com o botão direito no projeto e escolha **Excluir projeto…**, ou use a lixeira no cabeçalho do projeto.

Nos dois casos, é preciso digitar o nome do projeto. Com trabalho em andamento, a exclusão espera terminar. Se o projeto estiver vinculado a uma pasta Git, a pasta continua no disco.
