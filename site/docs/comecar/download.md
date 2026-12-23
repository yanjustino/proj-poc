---
sidebar_position: 0
title: Download
description: Baixe o Senpai 0.3.9 para Windows, Mac ou Linux.
---

import Downloads from '@site/src/components/Downloads';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Download

**Senpai 0.3.9** para Windows, Mac e Linux. Escolha o pacote do seu computador. Ele abre direto, sem conta e sem chave de ativação.

A 0.3.8 só teve pacotes para Windows, então quem usa Mac ou Linux pula da 0.3.7 direto para a 0.3.9. Veja as [novidades](../referencia/novidades.md).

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
Get-FileHash .\Senpai-0.3.9-windows-x64.zip -Algorithm SHA256
```

</TabItem>
<TabItem value="mac" label="Mac">

```bash
shasum -a 256 Senpai-0.3.9-macos-arm64.dmg
```

</TabItem>
<TabItem value="linux" label="Linux">

```bash
sha256sum Senpai-0.3.9-linux-x64.tar.gz
```

</TabItem>
</Tabs>

No Mac e no Linux, dá para conferir com a [lista de somas](pathname:///downloads/0.3.9/Senpai-0.3.9-SHA256SUMS.txt). Baixe a lista para a mesma pasta do pacote e rode:

```bash
shasum -a 256 -c --ignore-missing Senpai-0.3.9-SHA256SUMS.txt   # Mac
sha256sum -c --ignore-missing Senpai-0.3.9-SHA256SUMS.txt       # Linux
```

A resposta deve ser o nome do pacote seguido de `OK`. O `--ignore-missing` pula os pacotes que você não baixou.
