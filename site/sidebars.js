// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docs: [
    'intro',
    {
      type: 'category',
      label: 'Começar',
      collapsed: false,
      items: ['comecar/download', 'comecar/instalacao', 'comecar/primeiros-passos', 'comecar/evoluir-um-sistema', 'comecar/conceitos'],
    },
    {
      type: 'category',
      label: 'Funcionalidades',
      collapsed: false,
      link: {
        type: 'generated-index',
        title: 'Funcionalidades',
        description: 'Cada funcionalidade do Senpai 0.3.10: para que serve, onde fica e como usar.',
        slug: '/funcionalidades',
      },
      items: [
        'funcionalidades/dot',
        'funcionalidades/projetos',
        'funcionalidades/documentos',
        'funcionalidades/visao-geral',
        'funcionalidades/arquitetura',
        'funcionalidades/requisitos-e-decisoes',
        'funcionalidades/backlog',
        'funcionalidades/handoff',
        'funcionalidades/chat-e-ideias',
        'funcionalidades/evolucao',
        'funcionalidades/logs-e-custos',
      ],
    },
    {
      type: 'category',
      label: 'Configuração',
      collapsed: false,
      items: ['configuracao/agentes', 'configuracao/mcp-skills-stacks', 'configuracao/dados-e-git'],
    },
    {
      type: 'category',
      label: 'Referência',
      collapsed: false,
      items: [
        'referencia/atalhos',
        'referencia/novidades',
        'referencia/problemas',
        'referencia/desenvolvimento',
      ],
    },
  ],
};

export default sidebars;
