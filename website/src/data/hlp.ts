export type Etapa = {
  fase: string;
  nome: string;
  papeis: string;
  acao: string;
  apoio: string[];
  artefato: string;
  detalhe: string;
};

export const etapas: Etapa[] = [
  {
    fase: 'Comunicação',
    nome: 'Identificar oportunidade e desejo',
    papeis: 'PM',
    acao: 'Representa o negócio e leva a oportunidade ao Steward Context Engineer e ao SME de Portfólio.',
    apoio: ['JIP', 'Contexto de negócio'],
    artefato: 'Oportunidade qualificada',
    detalhe: 'Contexto de negócio, valor, risco e prioridade.',
  },
  {
    fase: 'Planejamento',
    nome: 'Explorar e refinar',
    papeis: 'PM, Steward e SME',
    acao: 'Os três conduzem o ciclo de discovery e o refinamento da demanda.',
    apoio: ['MHL', 'Senpai'],
    artefato: 'Artefatos de planejamento',
    detalhe: 'Requisitos refinados, PRD e plano versionados.',
  },
  {
    fase: 'Modelagem: análise',
    nome: 'Definir artefatos de decisão',
    papeis: 'Steward Context Engineer e Comitê WAR',
    acao: 'Consolidam e mantêm os artefatos consistentes e rastreáveis.',
    apoio: ['Senpai', 'Backlog governado'],
    artefato: 'C4, ADR e features',
    detalhe: 'Histórias e backlog priorizado, prontos para delivery.',
  },
  {
    fase: 'Modelagem: design',
    nome: 'Modelar no Comitê WAR',
    papeis: 'Staff SWE, Solutions Architect e Engineering Manager',
    acao: 'O comitê produz, valida e documenta toda a modelagem.',
    apoio: ['MHL', 'WAR', 'Architecture Control Plane'],
    artefato: 'O COMO FAZER',
    detalhe: 'Arquitetura decidida, padrões e caminho de construção.',
  },
  {
    fase: 'Construção',
    nome: 'Construir e entregar',
    papeis: 'Developers e Steward Context Engineer',
    acao: 'Constroem o low-code e os testes automatizados.',
    apoio: ['MHL', 'Radahn-Agent'],
    artefato: 'Incremento verificável',
    detalhe: 'Aplicação versionada e testes automatizados.',
  },
  {
    fase: 'Implantação',
    nome: 'Implantar e operar',
    papeis: 'Platform Engineers',
    acao: 'Publicam e operam sobre caminhos aprovados.',
    apoio: ['Operator', 'Kubernetes/EKS'],
    artefato: 'Evidência de operação',
    detalhe: 'Logs, métricas e telemetria para o próximo ciclo.',
  },
];

export type Papel =
  | 'PM' | 'SME de Portfólio' | 'Steward Context Engineer' | 'Developers'
  | 'Comitê WAR' | 'Platform Engineers' | 'Data Engineer';

export const papeis: Papel[] = [
  'PM', 'SME de Portfólio', 'Steward Context Engineer', 'Developers',
  'Comitê WAR', 'Platform Engineers', 'Data Engineer',
];

export const responsabilidades: {
  etapa: string; papeis: Papel[]; atividade: string; saida: string;
}[] = [
  {
    etapa: 'Oportunidade e desejo',
    papeis: ['PM', 'Steward Context Engineer', 'SME de Portfólio'],
    atividade: 'O PM, representando o negócio, levanta a oportunidade e a leva ao Steward e ao SME para enquadrar valor, risco e prioridade.',
    saida: 'Oportunidade qualificada e contexto de negócio compartilhado.',
  },
  {
    etapa: 'Discovery e refinamento',
    papeis: ['PM', 'Steward Context Engineer', 'SME de Portfólio'],
    atividade: 'Os três conduzem o discovery com MHL e Senpai para refinar a demanda e produzir os artefatos de planejamento de forma governada.',
    saida: 'Requisitos refinados e artefatos de planejamento versionados.',
  },
  {
    etapa: 'Artefatos de decisão',
    papeis: ['Steward Context Engineer', 'Comitê WAR'],
    atividade: 'Com apoio do Senpai, os artefatos são gerados e mantidos consistentes.',
    saida: 'C4 Model, ADRs, features, histórias e backlog prontos para delivery.',
  },
  {
    etapa: 'Modelagem e arquitetura',
    papeis: ['Comitê WAR'],
    atividade: 'O trio de negócio aciona o comitê, onde a modelagem é produzida, validada e documentada.',
    saida: 'Arquitetura decidida, padrões definidos e caminho de construção acordado.',
  },
  {
    etapa: 'Delivery e construção',
    papeis: ['Developers', 'Steward Context Engineer'],
    atividade: 'O time usa o MHL para interagir com o Radahn-Agent, gerar o low-code e realizar o deploy, com revisão por pares e evidências.',
    saida: 'Aplicação construída, versionada e implantada.',
  },
  {
    etapa: 'Base pronta para produção',
    papeis: ['Platform Engineers'],
    atividade: 'A plataforma provê features, pipelines e facilitadores antes da demanda.',
    saida: 'Paved roads, pipelines e capacidades operacionais por autosserviço.',
  },
  {
    etapa: 'Dados',
    papeis: ['Data Engineer'],
    atividade: 'Assume a democratização de dados e a construção de SOR, SOT e SPEC.',
    saida: 'Dados disponíveis, governados e reutilizáveis entre contextos.',
  },
  {
    etapa: 'Qualidade e foco do squad',
    papeis: ['Developers'],
    atividade: 'Com infraestrutura e dados absorvidos, o time se concentra no low-code e nos testes automatizados.',
    saida: 'Cobertura de testes automatizados e incremento verificável.',
  },
];
