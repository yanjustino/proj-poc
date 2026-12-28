---
sidebar_position: 4
title: Desenvolvimento
description: Rodar o Senpai a partir do código, gerar os pacotes e editar esta documentação.
---

# Desenvolvimento

Esta página é para quem trabalha no código do Senpai.

## Estrutura do repositório

| Caminho | Conteúdo |
| --- | --- |
| `frontend/` | Interface em JavaScript, Vite e componentes da tela do projeto. |
| `src-tauri/` | Aplicativo desktop em Rust/Tauri, comandos, integração com Git e execução do mhl. |
| `resources/workflows/` | Fluxos de arquitetura, backlog, revisão e handoff. |
| `docs/` | Material de referência, casos de exemplo e logos. |
| `site/` | Esta documentação, em Docusaurus. |

## Rodar a partir do código

Você precisa de:

- Node.js compatível com Vite 7 (20.19+ ou 22.12+) e npm;
- Rust 1.87+ e os [pré-requisitos do Tauri 2](https://v2.tauri.app/start/prerequisites/) para o seu sistema;
- `cargo-tauri` 2 (`cargo install tauri-cli --version '^2'`).

```bash
cd frontend
npm ci
cd ../src-tauri
cargo tauri dev
```

Os workflows são lidos de `resources/workflows/` durante o desenvolvimento e incorporados ao aplicativo no build. O app aberto guarda os workflows antigos até ser reaberto.

## Gerar os pacotes

| Pacote | Comando | Saída |
| --- | --- | --- |
| Mac | `cargo tauri build`, em `src-tauri` | `.dmg` |
| Windows x64 e ARM64 | `scripts/build-windows.sh`, no Mac ou no Linux | Um zip por arquitetura em `dist/`, com compilação cruzada via `cargo-xwin` |
| Linux x64 | `scripts/build-linux.sh` | Um tar.gz com o AppImage em `dist/`, compilado num container Ubuntu 22.04 |

O cabeçalho de cada script lista o que instalar antes. Depois do build de Linux, `scripts/testar-linux.sh` abre o pacote num Red Hat 9 de teste (AlmaLinux 9, em container), chama um servidor MCP em Python por ele e grava fotos e o resultado em `dist/`.

## Esta documentação

O site fica em `site/` e usa [Docusaurus](https://docusaurus.io/).

```bash
cd site
npm ci
npm start        # servidor local com recarga automática
npm run build    # gera o site estático em site/build
npm run serve    # serve o build localmente
```

- As páginas ficam em `site/docs/`, em Markdown. A ordem da barra lateral está em `site/sidebars.js`.
- A página inicial é `site/src/pages/index.js`.
- A apresentação animada da página inicial é `site/static/apresentacao/index.html`.
- As capturas de tela ficam em `site/static/img/telas/` e entram nas páginas com `<Tela src="/img/telas/arquivo.webp" legenda="…" />`.
