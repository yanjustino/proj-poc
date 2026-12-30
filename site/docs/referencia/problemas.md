---
sidebar_position: 3
title: Solução de problemas
description: O que fazer quando o Senpai não abre, não encontra o agente, recusa um arquivo ou não libera o backlog.
---

# Solução de problemas

## Instalação

**O Windows diz "O Windows protegeu o computador".**
Clique em **Mais informações** e em **Executar assim mesmo**. O aviso aparece porque o executável não tem assinatura de desenvolvedor.

**No Windows, o Dot sumiu do topo da tela.**
Desde a 0.3.8, o Dot recolhido fica no ícone do Senpai na bandeja, perto do relógio. No Windows 11, o ícone costuma ficar dentro da seta **^**: arraste-o para a barra para deixá-lo à vista. Para ter a barra preta no topo de volta, ligue **Notch no topo da tela** nas Configurações do Dot. Veja [O notch no Windows](../funcionalidades/dot.md#o-notch-no-windows).

**O Mac não abre o app na primeira vez.**
Abra com o botão direito → **Abrir**. Se ainda bloquear, vá em **Ajustes do Sistema → Privacidade e Segurança** e clique em **Abrir Mesmo Assim**.

**No Linux, o Dot não fica no topo da tela.**
O Senpai força o XWayland em sessões Wayland. Confira se o XWayland está instalado. O pacote pede glibc 2.34 ou mais nova.

## Agentes

**"Nenhum agente instalado".**
Instale o CLI de um agente (Codex, Claude, Devin, Antigravity ou Copilot), autentique e abra o Senpai de novo. No Mac e no Linux, o CLI precisa estar no `PATH` do shell de login.

**"(agente) não foi encontrado neste computador".**
O agente escolhido não está instalado nesta máquina. Escolha outro nas configurações. O Senpai não troca sozinho.

**"Não é possível trocar o agente agora".**
Há execuções em andamento. Espere terminarem ou cancele antes de trocar.

**O limite de uso do agente foi atingido.**
A barra de status avisa a partir de 80%. O bloco **Limites** das configurações diz quando a janela reinicia. Diminua o **Paralelismo** para gastar o limite mais devagar.

**"A conexão com o Codex caiu. Reconectando".**
Não precisa fazer nada: o Codex tenta se reconectar. Se a chamada falhar, o Senpai tenta de novo, até três vezes, e a tela mostra a tentativa em curso. Se a geração do backlog parar, gere de novo: ela segue de onde estava.

## Servidores MCP

**O servidor aparece como Falhou.**
Na aba Ideias, clique em **MCP** e em **Testar** para ver o erro. "Executável não encontrado" pede o nome certo do programa ou o caminho completo.

**No Linux, um servidor MCP em Python não abre ("No module named 'encodings'").**
É um defeito dos pacotes até a 0.3.11, corrigido na 0.3.12. Atualize o Senpai.

**O servidor esquece o que foi feito na consulta anterior.**
Cada consulta abre uma conexão nova. Um servidor que depende de lembrar a anterior não funciona no Senpai.

## Links nas Ideias

**O link não abriu.**
Clique na linha abaixo da resposta para ver o motivo. As causas mais comuns são página com login, site que bloqueia acesso automático e endereço que só responde na VPN. Anexe o conteúdo como arquivo.

**A página veio quase vazia.**
Algumas páginas só montam o texto com JavaScript. Para lê-las, o Senpai precisa do Chrome, Edge, Chromium ou Brave instalado.

## Documentos

**O Senpai recusa uma imagem.**
Imagens não são lidas. Envie o conteúdo como texto, PDF ou documento do Office.

**O PDF foi recusado.**
PDF escaneado precisa de OCR antes.

**A fonte ficou como Parcial.**
O documento é grande demais e o final não foi lido. Divida o arquivo e adicione as partes.

**A fonte ficou como Interrompida.**
O processamento parou antes do fim. O que já tinha sido aplicado ficou. Clique em **Processar →** para completar.

**A fonte falhou.**
Clique no erro, na coluna Status, para ver o motivo. Use **Tentar novamente**. A aba [Logs](../funcionalidades/logs-e-custos.md) mostra a execução completa, com as chamadas ao agente.

**Soltei arquivos na área de trabalho e nada aconteceu.**
Solte no Dot ou use **Adicionar fonte** na aba Documentos. No Mac, abra o Dot antes de soltar.

**O arquivo já está no projeto.**
O Dot pergunta antes de processar de novo um arquivo com o mesmo nome. Use **Adicionar mesmo assim** só se for uma versão nova: processar de novo gasta tokens.

## Arquitetura e backlog

**Respondi a uma dúvida e ela voltou.**
Ela aparece como **Respondida, mas não absorvida**, com o motivo quando ele é conhecido. Complete a resposta e aplique de novo. Veja [Aplicar as respostas](../funcionalidades/backlog.md#aplicar-as-respostas).

**"Ainda não pode virar backlog".**
A aba Features lista o que bloqueia, cada item com o botão que resolve. Os mais comuns são documentos pendentes e sugestões pendentes. Veja [Backlog](../funcionalidades/backlog.md#antes-do-desenho-pronto-o-diagnóstico).

**Numa evolução, o backlog não sai mesmo com o código lido.**
É a trava da 0.3.7: siga a aba Evolução até **Levar ao desenho**. Veja [A trava do backlog](../funcionalidades/evolucao.md#a-trava-do-backlog).

**Uma fonte nova não mudou um requisito.**
O item é protegido por uma fonte de mais autoridade, foi editado à mão ou está travado. A mudança virou sugestão em [Requisitos e decisões](../funcionalidades/requisitos-e-decisoes.md#sugestões).

**O chat não cita o código do repositório.**
Por enquanto, o chat lê só os repositórios que vieram de uma pasta local. Repositório que veio por link ainda não entra.

## O motor

**A pílula do mhl diz "Reconectando…" ou "indisponível".**
Clique no botão ao lado da pílula, **Reconectar ao mhl**, no pé do Dot ou na barra de status. A conexão é verificada a cada 20 segundos.

**Onde está o registro do app?**
Em `logs/app.log`, dentro da pasta de dados. Veja [onde ficam os dados](../configuracao/dados-e-git.md#onde-ficam-os-dados).

## Limites conhecidos

- O Senpai não levanta dúvidas que nenhum documento menciona.
- Uma regra com hora marcada pode ficar sem o que a dispara no desenho. Confira as regras de prazo e horário.
- Uma ou outra pergunta já respondida pode continuar aberta.
