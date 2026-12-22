---
sidebar_position: 3
title: Dados e Git
description: Onde o Senpai guarda os projetos, como escolher outra pasta e como versionar um projeto em Git.
---

# Dados e Git

## Onde ficam os dados

Os projetos e as configurações ficam fora da pasta do aplicativo. Atualizar o Senpai não mexe neles.

| Sistema | Pasta |
| --- | --- |
| Windows | `%APPDATA%\senpai` |
| Mac | `~/Library/Application Support/senpai` |
| Linux | `~/.config/senpai` |

Dentro dela:

| Caminho | Conteúdo |
| --- | --- |
| `data/projects/` | Um diretório por projeto, com as fontes (`raw/`), os artefatos, o chat e os logs de execução. |
| `state/` | O estado do app. |
| `logs/app.log` | O registro do app. |

Se a pasta `senpai` ainda não existe, o Senpai reutiliza a pasta da instalação anterior.

### Usar outra pasta

Defina a variável de ambiente `SENPAI_APPDATA_DIR` com o caminho da pasta que deve conter `data/` e `state/`. Serve para guardar os projetos num disco separado ou para testar sem tocar nos seus dados.

```bash
SENPAI_APPDATA_DIR=/caminho/para/dados ./Senpai.AppImage
```

## Versionar um projeto em Git

Um projeto pode ser guardado num repositório Git. Assim a equipe compartilha o projeto e cada pessoa trabalha na própria branch.

O versionamento fica na aba **Compartilhar** → **Versionamento (git)**. Também se chega lá clicando na branch, na barra de status.

### Vincular

1. Clique em **Vincular pasta git** e escolha uma pasta.
2. Se ela não for um repositório, o Senpai pergunta **Criar um repositório git?**. Clique em **Criar e versionar**.

Os commits vão sempre para a sua branch, `senpai/` seguido do seu `user.name` do git, nunca para a principal.

### Salvar e enviar

| Ação | O que faz |
| --- | --- |
| **Salvar versão** | Faz o commit, com a *Mensagem da versão* opcional. |
| **Enviar** | Faz o push. Só aparece com um `origin`. |
| **Começar a partir de…** | Troca o projeto pelo conteúdo da branch de outra pessoa, guardando um backup. |
| **Desvincular** | Desfaz o vínculo. A pasta continua no disco. |

Duas opções automatizam o fluxo:

- **Commit automático a cada execução concluída**;
- **Enviar automaticamente após cada commit**.

A tela mostra a última versão e o estado: *tudo salvo*, *N mudanças ainda não salvas*, *N commits a enviar*, *sem remote* ou *enviado*. A barra de status mostra a branch e ↑N commits a enviar.

:::warning O repositório leva prompts e logs

O projeto versionado inclui o texto dos prompts enviados aos agentes e os logs. Trate o repositório com o mesmo cuidado do projeto.

:::

### Abrir um projeto versionado em outra máquina

- **Abrir pasta**: escolha a pasta do repositório já clonado. Se o projeto não existe na máquina, ele é recriado a partir dela.
- **Importar projeto → Repositório**: informe o link e a branch, e clique em **Clonar e abrir**.

Novos projetos versionados gravam o arquivo `.senpai-project.json`. **Abrir pasta** e **Importar projeto** também reconhecem os marcadores do formato anterior.
