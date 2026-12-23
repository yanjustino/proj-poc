---
sidebar_position: 3
title: Documentos
description: Trazer fontes ao projeto, escolher o tipo e a autoridade, processar, anotar e reprocessar.
---

# Documentos

Documentos são as fontes do projeto: o que as pessoas pedem, decidem e são obrigadas a cumprir, e como o sistema atual é construído. Cada fonte processada atualiza o desenho C4, os requisitos, os atributos de qualidade e as ADRs.

## Três jeitos de trazer uma fonte

1. **Soltar no Dot.** Arraste os arquivos até o Dot. Eles entram e são processados na hora. Veja [O Dot](dot.md#soltar-arquivos).
2. **Adicionar arquivo, no Dot.** Abre a galeria de tipos de fonte.
3. **Adicionar fonte, na aba Documentos.** Abre a mesma galeria, **De onde vem o contexto?**. O atalho **Já sei o que é: escolher arquivos** pula a galeria.

:::info Registrar não é processar

Pela aba Documentos, uma fonte registrada fica **Pendente** até alguém clicar em **Processar →** na linha ou em **Processar pendentes (N)**. Os formulários têm dois botões: **Apenas registrar** e **Registrar e processar**.

:::

## Os tipos de fonte

A galeria divide as fontes em três grupos.

### O negócio

*O que as pessoas pedem, decidem e são obrigadas a cumprir.*

| Tipo | Formatos | Observações |
| --- | --- | --- |
| **Transcrição** | .txt, .md, .docx, .html | Legendas .vtt e .srt precisam ser salvas como .txt antes. |
| **Anotação livre** | texto | Botão **Escrever**. |
| **Office** | .docx, .pptx, .xlsx | Convertidos para Markdown. Não lê .doc, .ppt, .xls nem arquivos com senha. Planilhas entram até 2.000 linhas e 50 colunas por aba. |
| **PDF** | .pdf | PDF escaneado é recusado: passe um OCR antes. Acima de cerca de 480 mil caracteres, o final não é lido e a fonte fica **Parcial**. |
| **LaTeX** | .tex | Lê os `\input` e `\include`. |
| **Página web** | link ou .html | A página é baixada na hora: é uma foto, não um link vivo. |

### O sistema

*Como o que existe hoje é construído e se conecta.*

| Tipo | Formatos | Observações |
| --- | --- | --- |
| **Repositório** | link ou pasta local | Veja [Repositórios](#repositórios). |
| **Código** | .py, .go, .cs, .java, .kt, .js, .ts, .rb, .php, .rs, .swift, .c, .cpp e outros | Também aceita um trecho colado. |
| **Diagrama (draw.io)** | .drawio, .dio | |
| **Dados e contratos** | .json, .yml, .yaml, .sql, .feature, .proto, .graphql, .xml | |
| **Markdown** | .md | Também dá para escrever. |
| **Stack tecnológica** | | Abre a **Base técnica**. Veja [Stacks](../configuracao/mcp-skills-stacks.md#stacks). |

### O agente

*Orienta o desenvolvimento; não entra no desenho.*

| Tipo | Observações |
| --- | --- |
| **Skill de agente** | Um `SKILL.md`. Não é processada e não entra no desenho. Vai para o pacote de handoff, em `.agents/skills/`. Veja [Skills](../configuracao/mcp-skills-stacks.md#skills). |

## Formatos aceitos

Resumo do que o Senpai lê, por qualquer caminho:

- **Texto:** .txt, .md, .json, .yml, .yaml, .sql, .feature
- **Código:** .py, .go, .cs, .java, .kt, .js, .jsx, .ts, .tsx, .rb, .php, .rs, .swift, .c, .h, .cpp, .hpp, .sh, .xml, .proto, .graphql, .tf
- **PDF:** .pdf
- **Convertidos para Markdown:** .docx, .pptx, .xlsx, .drawio, .dio, .html, .htm, .xhtml, .tex

Imagens não são lidas. Envie o conteúdo como texto, PDF ou documento do Office.

## Repositórios

O tipo **Repositório** tira um retrato do sistema atual. O modal **Retrato de um repositório** tem duas abas:

- **Link:** o link do repositório e, se quiser, a branch.
- **Pasta local:** clique em **Escolher…**.

A caixa **Análise profunda pelo agente de código** pede ao agente uma leitura mais funda, com evidência arquivo:linha. Ela vem marcada nos projetos de evolução e roda em segundo plano.

O retrato entra como fontes AS-IS: estrutura, stack e dependências, regras e decisões, testes, API, dados e integrações. Só arquivos versionados entram e segredos ficam de fora. O clone por link é temporário.

## A tabela de fontes

A aba **Documentos do projeto** lista as fontes com as colunas **Nome**, **Tipo**, **Escopo** (só em evolução), **Status**, **Última atualização** e **Ações**. Os filtros são **Todas**, **Processadas**, **Com falha** e **Pendentes**.

### Status

| Status | Significa |
| --- | --- |
| **Pendente** | Registrada, ainda não processada. |
| **Na fila** | Esperando a vez. |
| **Classificando…** | O Senpai está identificando o tipo. |
| **Processando…** | Em leitura. A coluna mostra a etapa, o tempo e os tokens. |
| **Processada** | Pronta. Debaixo do nome aparecem a duração, as chamadas, os tokens e o custo. |
| **Parcial** | Só parte da fonte foi lida. |
| **Interrompida** | Parou antes do fim. O que já tinha sido aplicado ficou. Processe de novo para completar. |
| **Falhou** | Clique no erro para ver os detalhes. |
| **Referência** | Fica só para o chat consultar. |

Enquanto processa, a fonte passa pelas etapas *Lendo a fonte*, *Identificando o tipo*, *Requisitos e atributos de qualidade*, *Decisões (ADRs)*, *Desenho C4*, *Aplicando no desenho*, *Mapa de contextos* e *Visões dinâmicas*. Uma fonte longa mostra *parte X de Y*. Num lote, as decisões, o desenho e a aplicação aparecem juntos, como *Decisões e desenho C4*.

### Ações da linha

- **Processar →**, que vira **Tentar novamente** depois de uma falha.
- **Ver conteúdo** e **Baixar arquivo original**.
- **Anotar fonte**: corrige o que a fonte diz de errado. Veja abaixo.
- **Processar de novo** (↻): corrige o que a fonte trouxe ao desenho. Aparece em fontes já processadas.
- **Remover fonte**.

## Tipo e autoridade

A coluna **Tipo** diz o que o documento é. Ela define como ele é lido, o que pode gerar e quanta autoridade tem sobre as outras fontes. Por padrão fica em **Automático**, e o tipo identificado aparece como *Auto · (tipo)*. O motivo da escolha aparece ao passar o ponteiro.

| Tipo | Autoridade |
| --- | --- |
| Lei ou norma | obrigatória |
| Licença de operação | obrigatória |
| Contrato | contratual |
| Licença de software | contratual |
| Política interna | institucional |
| Negócio, Técnico, Manual, Pesquisa, Cadastral, Outro | informativa |

Com duas ou mais fontes de uma vez, o Senpai classifica o lote antes e processa da autoridade maior para a menor. Quando uma fonte mais fraca tenta mudar um item que veio de uma mais forte, a mudança vira **sugestão**, que você revisa em [Requisitos e decisões](requisitos-e-decisoes.md#sugestões).

## Vários documentos juntos

Quando dois ou mais documentos novos entram juntos, o Senpai os processa em duas faixas, depois da classificação. Enquanto as decisões e o desenho de um documento rodam, a leitura do seguinte já roda ao lado. Cada documento é desenhado logo depois da própria leitura, e a leitura do seguinte só entra no projeto depois desse desenho. Por isso cada documento vê o mesmo projeto que veria se fosse processado sozinho.

Na tabela, o documento em leitura aparece como **Processando…** com *Requisitos e atributos de qualidade*, e o documento em desenho como **Processando…** com *Decisões e desenho C4*. Cada linha conta o próprio tempo, e cada documento vira **Processada** assim que termina.

Um documento sozinho, uma anotação e o **Processar de novo** seguem um por vez, como antes.

Se o agente parar de responder no meio (acesso vencido, por exemplo), o lote para ali. Os documentos que já tinham começado ficam **Parcial**. Os que nem começaram aparecem como **Falhou**, com o aviso *Não processada*, e podem ser processados de novo depois.

Trocar o tipo de uma fonte já processada pergunta **Reprocessar a fonte?**.

## Anotar uma fonte

Use **Anotar fonte** quando um documento tem um erro que você conhece. A anotação prevalece sobre o texto da fonte.

1. Clique no ícone **Anotar fonte** na linha.
2. Escreva a correção.
3. Clique em **Salvar e processar** (fonte pendente) ou **Salvar e reprocessar** (fonte já processada). **Apenas salvar** guarda sem processar.

A linha ganha o selo **Anotada**, ou **Anotação pendente** enquanto a anotação não foi aplicada.

## Remover uma fonte

Clique em **Remover fonte** e confirme. O que acontece depende do estado:

- **Já processada:** o desenho, os requisitos e os atributos são refeitos sem ela. As edições manuais ficam.
- **Ainda não processada:** sai das fontes sem afetar o desenho.
- **Referência:** sai de Documentos, e o chat deixa de consultá-la.

## Base técnica

Sem stack definida, a aba mostra: **Base técnica:** *defina as stacks antes de processar. Depois, cada mudança custa uma nova passada pelo agente.* Clique em **Gerenciar** para escolher as stacks. Veja [Stacks](../configuracao/mcp-skills-stacks.md#stacks).

## Escopo, numa evolução

Em projetos de evolução, cada fonte tem um **Escopo**: **AS-IS · sistema atual** ou **TO-BE · mudança**. O seletor **Novas fontes** define o padrão, e **Automático** deixa o Senpai decidir.

## Limites conhecidos

- Documento muito grande é lido só em parte, e a aba Documentos avisa. Para ler tudo, divida o arquivo.
- O Senpai não levanta dúvidas que nenhum documento menciona.
