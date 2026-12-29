---
title: Radahn
description: Como o Radahn transforma uma decisão de arquitetura em APIs declaradas em YAML, sem código por caso de uso.
---

O Radahn é um motor de execução de APIs REST orientado por configuração. Em vez de escrever código para cada caso de uso, o time **declara** as rotas e o comportamento delas em um arquivo, o `radahn.yaml`. O motor lê esse arquivo e passa a servir a API.

Na HLP, ele é o pilar **Low-Code** e apoia a etapa de [construir e entregar](../instancia/fluxo.mdx). Seu ponto forte são APIs de integração e BFFs, a camada que consulta várias fontes e monta a resposta para uma tela.

## Da decisão à implantação

<DiagramaRadahn />

| Passo | O que acontece | Quem responde |
| --- | --- | --- |
| Receber a decisão | O squad recebe o COMO FAZER, com arquitetura, contratos e padrões | [Comitê WAR](../instancia/comite-war.md) |
| Declarar a API | O **Radahn-Agent** ajuda a escrever o `radahn.yaml` a partir do caso de uso | Developers |
| Verificar | O time revisa o arquivo por pares e constrói os testes automatizados | Developers |
| Preparar a entrega | O **Radahn Operator** converte a especificação aprovada em recursos implantáveis | Platform Engineers |

As histórias, os critérios de aceite e os contratos preparados com o [Senpai](./senpai.md) dão contexto a esse trabalho.

## Como o motor atende uma requisição

<DiagramaRequisicao />

Cada rota tem uma lista ordenada de passos. Cada passo executa uma **skill**, como consultar um banco ou chamar uma API, e entrega o resultado ao seguinte. O próprio arquivo diz o que fazer em caso de sucesso ou falha.

## Um exemplo

Esta rota consulta um cliente, responde 404 se ele não existir e devolve só os campos necessários:

```yaml title="radahn.yaml"
kind: ApplicationWorkflow
spec:
  requiredSkills: [PostgresQuery, EmptyValidation, OutputTransformer]
  routes:
    consultaCliente:
      method: GET
      url: /clientes/$codigoCliente
      pathParameters:
        - name: codigoCliente
          type: uuid
          required: true
  behaviors:
    consultaCliente:
      - name: BuscarCliente
        kind: PostgresQuery
        postgresQuery:
          resultType: Item
          sql: "SELECT cliente_id, nome FROM cliente WHERE cliente_id = $1"
          parameters: [$codigoCliente]
        onSuccess: NextStep
        onFailure:
          statusCode: 500
          message: "erro ao consultar cliente"
      - name: ValidarExistencia
        kind: EmptyValidation
        onSuccess: NextStep
        onFailure:
          statusCode: 404
          message: "cliente $codigoCliente inexistente"
      - name: MontarResposta
        kind: OutputTransformer
        fields:
          - {from: cliente_id, to: codigoCliente}
          - {from: nome, to: nomeCliente}
        onSuccess: Finish
```

Para mudar o comportamento, edite o arquivo e reinicie o motor. Não é preciso recompilar. O exemplo segue o esquema documentado do Radahn e serve de ilustração.

## O que já vem pronto

| Necessidade | O que o catálogo oferece |
| --- | --- |
| Validar | Regras lógicas, JSON Schema e conferência contra o banco |
| Consultar e gravar | Postgres, MySQL, DynamoDB e Redis |
| Integrar | Chamadas HTTP, autenticação OAuth 2.0, SQS, SNS e Kafka |
| Transformar | Campos, textos, datas, cálculos e coleções JSON |
| Agregar | Passos em paralelo, repetição por item e junção de resultados |
| Processar em segundo plano | Workers que rodam em ciclo, como consumidores de fila |

Quando falta uma skill, qualquer time pode contribuir com uma nova por **innersource**. Ela é escrita em Go, passa por testes e revisão e fica disponível para os outros squads.

## O que isso traz para a governança

- **O comportamento fica em um arquivo.** O `radahn.yaml` pode ser versionado, revisado e revertido como código.
- **Segredos ficam fora dele.** Credenciais vêm de variáveis de ambiente.
- **Erros de configuração aparecem cedo.** O motor confere rotas e skills ao iniciar e recusa um arquivo inválido.
- **A operação já tem o básico.** Há logs estruturados com identificador de correlação, ofuscação de dados sensíveis configurável e verificações de saúde.

:::warning[Modo debug]
O modo debug inclui as variáveis de ambiente na resposta, inclusive credenciais. Use-o apenas em desenvolvimento.
:::

## Onde entra o MHL

São dois motores, em momentos diferentes:

- **Na construção**, o [MHL](./mhl.md) conduz o trabalho dos Developers com o Radahn-Agent.
- **Na execução**, o Radahn interpreta o `radahn.yaml` e atende as requisições. Nenhum modelo de IA decide a resposta da API.

A IA ajuda a escrever a configuração. O que vai para produção é um arquivo que uma pessoa leu e aprovou.

## Radahn Operator

O Operator converte a especificação e a configuração aprovadas em recursos prontos para implantação pelos caminhos da [plataforma](./plataforma.md). A passagem mantém o versionamento, as políticas e as evidências produzidas pela instância.

## Low-code ou código tradicional

A escolha pertence à instância. Estas perguntas ajudam a decidir:

| Pergunta | Se a resposta for sim |
| --- | --- |
| A solução é uma API que valida, consulta, transforma e agrega? | O Radahn tende a acelerar |
| As skills existentes cobrem a maior parte dela? | O Radahn tende a acelerar |
| Falta uma skill que outros squads também usariam? | Considere contribuir com ela |
| Várias gravações precisam ser desfeitas juntas em caso de falha? | Considere código tradicional. O Radahn ainda não oferece transações entre passos |
| A regra de negócio ou o desempenho exige controle fino? | Considere código tradicional |
| Só uma parte da solução é específica? | Combine os dois |

Os dois caminhos passam por versionamento, revisão e testes. Registre a escolha em um ADR.

## Valide antes de adotar

No case do [SRO](../cases/sro.mdx), a squad colocou a validação do Radahn na meta da sprint 2, antes das funcionalidades de negócio. São dois usos: **atender telas**, como BFF, e **transmitir arquivos**. O resultado ainda não constava na fonte consultada.

Em outra instância, um spike pode responder às mesmas dúvidas antes de a história entrar na meta.
