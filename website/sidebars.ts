import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  hlp: [
    'intro',
    {
      type: 'category', label: 'Metodologia', collapsed: false,
      items: ['fundamentos/niveis', 'fundamentos/pilares', 'fundamentos/pressman', 'fundamentos/era-da-ia'],
    },
    {
      type: 'category', label: 'Instância do processo', collapsed: false,
      items: [
        'instancia/fluxo', 'instancia/governanca', 'instancia/papeis',
        'instancia/comite-war', 'instancia/responsabilidades', 'instancia/configurar',
      ],
    },
    {
      type: 'category', label: 'Cadeia de execução', collapsed: false,
      items: ['execucao/visao-geral', 'execucao/senpai', 'execucao/radahn', 'execucao/mhl', 'execucao/plataforma'],
    },
    {
      type: 'category', label: 'Cases', collapsed: false,
      items: ['cases/visao-geral', 'cases/portabilidade-de-entrada', 'cases/sro', 'cases/aprendizados', 'cases/medir-resultados'],
    },
    {type: 'category', label: 'Referência', collapsed: false, items: ['referencia/glossario', 'referencia/leituras', 'referencia/identidade']},
  ],
};

export default sidebars;
