---
sidebar_position: 1
title: Instalação
description: Como baixar, instalar, abrir e atualizar o Senpai 0.3.7 no Windows, no Mac e no Linux.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Instalação

O Senpai 0.3.7 tem pacotes para Windows, Mac e Linux. Ele abre direto, sem conta e sem chave de ativação.

## Baixe o pacote

Baixe o pacote do seu computador na [área de download](download.md):

| Pacote | Para |
| --- | --- |
| Windows x64 (`.zip`) | Windows 10 ou 11, PC comum |
| Windows ARM64 (`.zip`) | Windows 11 em PC ARM (Snapdragon) |
| macOS Apple Silicon (`.dmg`) | Mac com chip M1 ou mais novo |
| Linux x64 (`.tar.gz`) | glibc 2.34 ou mais nova (Red Hat 9) |

Não há pacote para Mac com processador Intel.

## Instale e abra

<Tabs groupId="sistema" queryString>
<TabItem value="windows" label="Windows" default>

1. Descompacte o zip numa pasta sua, por exemplo `Documentos\Senpai`.
2. Abra o `Senpai.exe`.
3. Se aparecer **O Windows protegeu o computador**, clique em **Mais informações** e depois em **Executar assim mesmo**. O aviso aparece porque o executável não tem assinatura de desenvolvedor.

O Dot aparece como uma pequena barra preta no centro do topo do monitor.

</TabItem>
<TabItem value="mac" label="Mac">

1. Abra o `.dmg` e arraste o **Senpai** para **Aplicativos**.
2. Na primeira vez, abra com o botão direito sobre o app e escolha **Abrir**. A assinatura do pacote é ad-hoc, não da Apple.
3. Se o Mac ainda bloquear, vá em **Ajustes do Sistema → Privacidade e Segurança** e clique em **Abrir Mesmo Assim**.

No Mac, o Dot mora na **barra de menus**, como o ícone do Senpai, e já começa aberto quando o app inicia.

</TabItem>
<TabItem value="linux" label="Linux">

O pacote é um AppImage pensado para o Red Hat 9. Ele já leva a WebKitGTK 4.1, que o Red Hat 8 e 9 não trazem.

```bash
tar -xzf Senpai-0.3.7-linux-x64.tar.gz
./Senpai-0.3.7-linux-x64/Senpai.AppImage
```

Em sessão Wayland, o Senpai usa o XWayland sozinho. Sem isso, o Dot não conseguiria ficar no topo da tela e por cima das outras janelas.

</TabItem>
</Tabs>

## Atualize uma versão anterior

Os projetos ficam fora da pasta do aplicativo, então atualizar não mexe neles.

<Tabs groupId="sistema" queryString>
<TabItem value="windows" label="Windows" default>

Feche o Senpai, descompacte o zip novo e troque a pasta antiga pela nova. Os projetos ficam em `%APPDATA%\senpai`.

</TabItem>
<TabItem value="mac" label="Mac">

Abra o `.dmg` novo e arraste o Senpai para **Aplicativos**, no lugar do antigo. Os projetos ficam em `~/Library/Application Support/senpai`.

</TabItem>
<TabItem value="linux" label="Linux">

Descompacte o pacote novo e abra o AppImage dele. Os projetos ficam em `~/.config/senpai`.

</TabItem>
</Tabs>

Para conferir a versão, olhe o canto direito da barra de baixo da área de trabalho: ela mostra **Senpai 0.3.7**.

## Confira o arquivo baixado

A [área de download](download.md#confira-o-arquivo-baixado) mostra o SHA-256 de cada pacote e como conferir.

## Antes de gerar conteúdo

O Senpai usa o CLI de um agente de IA instalado no seu computador: Codex, Claude, Devin, Antigravity ou Copilot. Instale e autentique pelo menos um deles antes de processar documentos. Veja [Agentes de IA](../configuracao/agentes.md).

:::note O que a 0.3.7 ainda não testou

Os pacotes de Windows foram conferidos por dentro e num ensaio no navegador, mas não foram abertos num Windows de verdade. O pacote de Linux foi aberto num Red Hat 9 de teste (AlmaLinux 9), não num Red Hat de verdade. Se algo falhar, veja [Solução de problemas](../referencia/problemas.md).

:::
