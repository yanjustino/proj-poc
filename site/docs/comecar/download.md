---
sidebar_position: 0
title: Download
description: Baixe o Senpai 0.3.16 para Windows, Mac ou Linux.
---

import Downloads from '@site/src/components/Downloads';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Download

**Senpai 0.3.16** para Windows, Mac e Linux. Escolha o pacote do seu computador. Não precisa de conta nem de chave de ativação. No Windows, há duas opções: o zip, que abre sem instalar, e o instalador, que põe o Senpai no menu Iniciar.

Na 0.3.16, o Senpai abre os links que você escreve numa conversa das Ideias, com qualquer agente. A tela de geração do backlog mostra o pedido, a etapa e o que o agente recebeu. Veja as [novidades](../referencia/novidades.md).

<Downloads />

Não há pacote para Mac com processador Intel.

## Depois de baixar

Siga a [instalação](instalacao.md) do seu sistema. Os pacotes não têm assinatura de desenvolvedor, então o Windows e o Mac pedem uma confirmação na primeira vez que o Senpai abre.

Para gerar conteúdo, o Senpai precisa do CLI de um [agente de IA](../configuracao/agentes.md) instalado e autenticado.

## Confira o arquivo baixado

Cada pacote tem um SHA-256, mostrado no cartão dele. Calcule o do arquivo baixado e compare.

<Tabs groupId="sistema" queryString>
<TabItem value="windows" label="Windows" default>

```powershell
Get-FileHash .\Senpai-0.3.16-windows-x64.zip -Algorithm SHA256         # zip
Get-FileHash .\Senpai-0.3.16-windows-x64-setup.exe -Algorithm SHA256   # instalador
```

</TabItem>
<TabItem value="mac" label="Mac">

```bash
shasum -a 256 Senpai-0.3.16-macos-arm64.dmg
```

</TabItem>
<TabItem value="linux" label="Linux">

```bash
sha256sum Senpai-0.3.16-linux-x64.tar.gz
```

</TabItem>
</Tabs>

No Mac e no Linux, dá para conferir com a [lista de somas](pathname:///downloads/0.3.16/Senpai-0.3.16-SHA256SUMS.txt). Baixe a lista para a mesma pasta do pacote e rode:

```bash
shasum -a 256 -c --ignore-missing Senpai-0.3.16-SHA256SUMS.txt   # Mac
sha256sum -c --ignore-missing Senpai-0.3.16-SHA256SUMS.txt       # Linux
```

A resposta deve ser o nome do pacote seguido de `OK`. O `--ignore-missing` pula os pacotes que você não baixou.
