---
sidebar_position: 1
title: Agentes de IA
description: Os agentes suportados, como o Senpai os encontra, modelo, esforço, limites de uso e paralelismo.
---

# Agentes de IA

O Senpai não tem IA própria. Ele usa o CLI de um agente instalado no seu computador, com as credenciais que você já configurou. O app não pede login.

## Agentes suportados

| Agente | Executável procurado | Modelos | Esforço | Limites de uso |
| --- | --- | --- | --- | --- |
| **Codex** | `codex` | Lista do próprio Codex | 4 níveis | Consultados na hora |
| **Claude** | `claude` | Sonnet, Opus, Fable e Haiku (mais recentes) | 5 níveis | O último limite visto |
| **Devin** | `devin` | Lista do Devin, por família, com custo | Sem escala | Não informa |
| **Antigravity** | `agy` | Lista do Antigravity | Sem escala | Não informa |
| **Copilot** | `copilot` | Catálogo do Copilot | 5 níveis, com um modelo escolhido | Não informa |

Sem nada escolhido, o padrão é o Codex.

## Como o Senpai encontra o agente

As listas de agentes só mostram os CLIs que estão no `PATH`. No Mac e no Linux, vale o `PATH` do shell de login.

- Sem nenhum agente: *Nenhum agente instalado*. Instale o CLI de um agente e abra o Senpai de novo.
- Agente em uso não encontrado: *(agente) não foi encontrado neste computador. Escolha outro agente.* O Senpai não troca sozinho.

Detalhes por agente:

- **Claude:** do `~/.claude/settings.json`, o Senpai copia só as chaves de acesso por AWS ou Vertex.
- **Devin:** o Senpai reaproveita o proxy e a organização do arquivo de configuração do usuário.

## Escolher agente, modelo e esforço

**No Dot:** engrenagem **Configurações** → **Agente e modelo**.

**Na área de trabalho:** clique no agente na **barra de status**, embaixo à direita. Ela mostra o agente, o modelo, o esforço e a predefinição do hub, por exemplo *Codex · GPT-5.6-Luna · esforço muito alto*. O clique abre um popover que fecha com <kbd>Esc</kbd> ou com um clique fora.

1. Em **Agente**, escolha da lista.
2. Em **Modelo**, busque em *Buscar modelo…*. Para um modelo fora da lista, use **Personalizado…**, escreva o nome e clique em **Aplicar**.
3. Em **Esforço**, escolha **Padrão** ou um nível: baixo, médio, alto, muito alto ou máximo. **Padrão** equivale a médio.

A escolha vale para as próximas chamadas, no projeto todo. Com uma execução em andamento, o Senpai recusa trocar o agente até ela terminar ou ser cancelada.

<Tela src="/img/telas/dot-agente-modelo.webp" legenda="Agente e modelo no Dot, com os limites de uso." estreita />

## Esforço por etapa

No popover da barra de status, **Por etapa** ajusta o esforço de cada etapa do hub C4: Classificação, Requisitos, Atributos, ADRs, Desenho C4, DER e mapas, e Revisão. As predefinições são:

- **Padrão**
- **Rápido**
- **Equilibrado**
- **Decisões**
- **Completo**

A tela estima o custo por documento, pela mediana das execuções anteriores.

## Limites de uso

O bloco **Limites** mostra uma barra por janela de uso, como *5 horas* e *Semanal*, com a hora em que reinicia. Ele se atualiza ao abrir as configurações, ao trocar de agente e a cada 5 minutos.

Quando uma janela passa de 80% ou é atingida, a barra de status avisa ao lado do agente, por exemplo *5 horas 92%* ou *semanal atingido*.

Devin, Antigravity e Copilot não informam os limites fora do site deles.

## Paralelismo

Também só no popover da barra de status:

- **Paralelismo:** quantas gerações rodam ao mesmo tempo, de 1 a 6. O padrão é 3.
- **Planos:** quantos planos de implementação rodam ao mesmo tempo, de 1 a 6. O padrão é 5.

Mais paralelismo termina antes, mas consome o limite do agente mais rápido.
