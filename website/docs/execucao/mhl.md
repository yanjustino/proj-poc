---
title: MHL
description: O motor que executa os workflows de IA do Senpai e conduz o trabalho com o Radahn-Agent.
---

A Meta-Harness Language (MHL) é uma linguagem declarativa para descrever pipelines de agentes de IA. Na HLP, ela é o **motor dos workflows de IA**: define os passos, o que cada agente pode receber e devolver e onde uma pessoa precisa decidir.

## Onde o motor aparece

No dia a dia, o time trabalha com as ferramentas que rodam sobre o MHL:

| Ferramenta | O que o time faz com ela | O que o MHL faz |
| --- | --- | --- |
| [Senpai](./senpai.md) | Refina a demanda e prepara arquitetura, backlog e handoff | Executa os workflows que leem as fontes, atualizam o desenho e geram os artefatos |
| [Radahn](./radahn.md) | Declara APIs em YAML com apoio do Radahn-Agent | Conduz a interação dos Developers com o agente |

Depois de pronta, a API roda no motor do próprio Radahn, sem depender do MHL.

C3PM, IUPops e outras capacidades também podem participar desse fluxo controlado. Você só precisa escrever MHL para criar ou adaptar um workflow. O exemplo a seguir mostra como ele funciona por dentro.

## Um discovery com aprovação humana

O workflow abaixo refina uma demanda, para à espera de aprovação e só então registra a proposta. O agente usa `echo` no lugar de um modelo, para que você possa executá-lo sem credenciais.

```js title="discovery.mh"
agent Refinador {
    command: "echo"
    guard: {
        input: [(texto) -> !texto.contains("CPF")]
    }
}

workflow Discovery {
    input demanda: string
    input aprovado: bool = false

    var proposta = ""

    step Refinar {
        proposta = Refinador.run(prompt: "Refine a demanda: ${demanda}")
    }

    step Aprovar {
        if (!aprovado) {
            pause("PM, Steward e SME revisam a proposta")
        }
    }

    step Registrar {
        log.info("[discovery] ${proposta}")
    }
}
```

Três elementos fazem o controle:

- **`guard`** recusa a chamada antes de ela chegar ao modelo. Aqui, a regra é simples e serve de ilustração. Procurar a palavra "CPF" não basta para proteger dados pessoais.
- **`step`** fixa a ordem do trabalho no programa.
- **`pause`** suspende a execução e registra o motivo.

## Testar o workflow

O processo também pode ser testado. Este teste garante que nada avança sem aprovação:

```js title="discovery.mh"
test discovery_exige_aprovacao {
    describe para_no_gate_humano {
        var r = Discovery.run(inputs: {demanda: "Reserva de salas"})
        are_equal(r.state, "paused")
        are_equal(r.executed, ["Refinar", "Aprovar"])
    }
}
```

## Executar

Baixe o <a href="pathname:///exemplos/discovery.mh" download>exemplo completo</a> e, com o MHL instalado, rode:

```bash
mhl test discovery.mh
mhl run discovery.mh --input demanda="Reserva de salas"
```

A segunda chamada termina com o workflow pausado:

```text
step: Refinar
step: Aprovar
executed 2 step(s)
"Discovery" paused (resume with --resume): PM, Steward e SME revisam a proposta
```

O exemplo foi verificado com o MHL 3.12.1. Para instalar e aprender a linguagem, veja o [tour do MHL](https://mh-language.github.io/mhl-core-runtime/tour.html) e o [repositório](https://github.com/mh-language/mhl-core-runtime).
