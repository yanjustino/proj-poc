---
sidebar_position: 1
title: Instalação
description: Como baixar, instalar, abrir e atualizar o Senpai 0.3.16 no Windows, no Mac e no Linux.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Instalação

O Senpai tem pacotes para Windows, Mac e Linux. A versão mais nova é a 0.3.16, nos três sistemas. Não precisa de conta nem de chave de ativação.

## Baixe o pacote

Baixe o pacote do seu computador na [área de download](download.md):

| Pacote | Para |
| --- | --- |
| Windows x64 (`.zip` ou instalador `.exe`) | Windows 10 ou 11, PC comum |
| Windows ARM64 (`.zip` ou instalador `.exe`) | Windows 11 em PC ARM (Snapdragon) |
| macOS Apple Silicon (`.dmg`) | Mac com chip M1 ou mais novo |
| Linux x64 (`.tar.gz`) | glibc 2.34 ou mais nova (Red Hat 9) |

Não há pacote para Mac com processador Intel.

## Instale e abra

<Tabs groupId="sistema" queryString>
<TabItem value="windows" label="Windows" default>

Escolha um dos dois caminhos.

**Com o instalador (`-setup.exe`)**

1. Abra o arquivo baixado e siga os passos. Ele instala só para o seu usuário e não pede administrador.
2. Abra o **Senpai** pelo menu Iniciar.

Se o WebView2, da Microsoft, não estiver no computador, o instalador o baixa. Para remover o Senpai, use **Configurações → Aplicativos** do Windows.

**Com o zip, sem instalar**

1. Descompacte o zip numa pasta sua, por exemplo `Documentos\Senpai`.
2. Abra o `Senpai.exe`.

Nos dois casos, se aparecer **O Windows protegeu o computador**, clique em **Mais informações** e depois em **Executar assim mesmo**. O aviso aparece porque o arquivo não tem assinatura de desenvolvedor.

O Dot já começa aberto no topo da tela. Recolhido, ele fica no ícone do Senpai na **bandeja**, perto do relógio, e um clique no ícone o abre de novo. No Windows 11, o ícone novo costuma ficar escondido dentro da seta **^**: arraste-o para a barra para deixá-lo à vista.

Quem prefere o Dot recolhido como uma barra preta no topo da tela liga **Notch no topo da tela** nas Configurações do Dot. Veja [O notch no Windows](../funcionalidades/dot.md#o-notch-no-windows).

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
tar -xzf Senpai-0.3.16-linux-x64.tar.gz
./Senpai-0.3.16-linux-x64/Senpai.AppImage
```

Em sessão Wayland, o Senpai usa o XWayland sozinho. Sem isso, o Dot não conseguiria ficar no topo da tela e por cima das outras janelas.

</TabItem>
</Tabs>

## Atualize uma versão anterior

Os projetos ficam fora da pasta do aplicativo, então atualizar não mexe neles.

<Tabs groupId="sistema" queryString>
<TabItem value="windows" label="Windows" default>

Feche o Senpai antes de atualizar. Os projetos ficam em `%APPDATA%\senpai`.

- **Com o zip:** descompacte o novo e troque a pasta antiga pela nova.
- **Com o instalador:** abra o `-setup.exe` da versão nova.

Para passar do zip para o instalador, instale e depois apague a pasta antiga. Os projetos são os mesmos nos dois.

Quem vem da 0.3.7 ou de antes: a barra preta some do topo da tela, e o Dot recolhido passa a ficar no ícone da bandeja. Para ter a barra de volta, ligue **Notch no topo da tela** nas Configurações do Dot.

</TabItem>
<TabItem value="mac" label="Mac">

Abra o `.dmg` novo e arraste o Senpai para **Aplicativos**, no lugar do antigo. Os projetos ficam em `~/Library/Application Support/senpai`.

Quem vem da 0.3.7: a barra da área de trabalho ganha o botão **–**, que esconde o Senpai. Ele volta pelo Dock ou pelo ícone na barra de menus.

</TabItem>
<TabItem value="linux" label="Linux">

Descompacte o pacote novo e abra o AppImage dele. Os projetos ficam em `~/.config/senpai`.

Quem vem da 0.3.7: a barra da área de trabalho ganha o botão **–**, que manda a janela para a barra de tarefas.

</TabItem>
</Tabs>

Para conferir a versão, olhe o canto direito da barra de baixo da área de trabalho: ela mostra **Senpai 0.3.16**.

## Confira o arquivo baixado

A [área de download](download.md#confira-o-arquivo-baixado) mostra o SHA-256 de cada pacote e como conferir.

## Antes de gerar conteúdo

O Senpai usa o CLI de um agente de IA instalado no seu computador: Codex, Claude, Devin, Antigravity ou Copilot. Instale e autentique pelo menos um deles antes de processar documentos. Veja [Agentes de IA](../configuracao/agentes.md).

:::note O que ainda não foi testado

Os pacotes de Windows da 0.3.16, zip e instalador, foram testados num Windows 11 numa máquina virtual ARM, não num PC x64 de verdade. O instalador foi testado em modo silencioso, sem uma versão anterior instalada. O pacote de Linux foi aberto num Red Hat 9 de teste (AlmaLinux 9), não num Red Hat de verdade. O processamento de vários documentos juntos foi medido com o Codex; com o Devin e o Claude, ainda não. As consultas MCP funcionaram nos pacotes dos três sistemas, mas uma conversa inteira com um agente real só foi feita no app de desenvolvimento. O formulário de perguntas das Ideias foi medido só com o Codex; se outro agente não escrever a pergunta no formato esperado, ela aparece em texto. No Linux, servidores MCP que rodam com `npx` ou `uvx` ainda não foram testados. A avaliação das dúvidas, a conferência das respostas e os dois modos das Ideias foram testados com o Codex no app de desenvolvimento, não dentro de um pacote nem com outro agente. A leitura de links nas Ideias foi testada por partes, com o Codex; falta uma conversa inteira dentro do aplicativo, com outro agente e numa rede com proxy. Se algo falhar, veja [Solução de problemas](../referencia/problemas.md).

:::
