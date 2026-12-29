import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'HLP',
  tagline:
    'Metodologia de engenharia de software para levar ideias à operação com IA governada.',
  favicon: 'marca/hlp-icone.svg',
  future: {v4: true},

  // Defina SITE_URL e BASE_URL no ambiente de publicação.
  url: process.env.SITE_URL ?? 'http://localhost:3000',
  baseUrl: process.env.BASE_URL ?? '/',

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  i18n: {defaultLocale: 'pt-BR', locales: ['pt-BR']},

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['pt'],
        indexBlog: false,
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      },
    ],
  ],

  presets: [
    [
      'classic',
      {
        docs: {sidebarPath: './sidebars.ts'},
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/social.png',
    colorMode: {respectPrefersColorScheme: true},
    docs: {sidebar: {hideable: true}},
    navbar: {
      logo: {alt: 'HLP', src: 'marca/hlp-principal.svg', srcDark: 'marca/hlp-negativo.svg', width: 99, height: 28},
      items: [
        {to: '/docs/intro', label: 'Metodologia', position: 'left', activeBaseRegex: '/docs/(intro|fundamentos)'},
        {to: '/docs/instancia/fluxo', label: 'Instância', position: 'left', activeBaseRegex: '/docs/instancia'},
        {to: '/docs/execucao/visao-geral', label: 'Execução', position: 'left', activeBaseRegex: '/docs/execucao'},
        {to: '/docs/cases/visao-geral', label: 'Cases', position: 'left', activeBaseRegex: '/docs/cases'},
      ],
    },
    footer: {
      links: [
        {
          title: 'Metodologia',
          items: [
            {label: 'O que é a HLP', to: '/docs/intro'},
            {label: 'Engenharia na era da IA', to: '/docs/fundamentos/era-da-ia'},
            {label: 'Glossário', to: '/docs/referencia/glossario'},
            {label: 'Identidade visual', to: '/docs/referencia/identidade'},
          ],
        },
        {
          title: 'Prática',
          items: [
            {label: 'Fluxo de ponta a ponta', to: '/docs/instancia/fluxo'},
            {label: 'Configurar uma instância', to: '/docs/instancia/configurar'},
            {label: 'Senpai', to: '/docs/execucao/senpai'},
            {label: 'Radahn', to: '/docs/execucao/radahn'},
            {label: 'Cases', to: '/docs/cases/visao-geral'},
          ],
        },
        {
          title: 'Referências',
          items: [
            {label: 'Pressman e Maxim', to: '/docs/fundamentos/pressman'},
            {label: 'MHL', href: 'https://mh-language.github.io/mhl-core-runtime/tour.html'},
            {label: 'NIST AI RMF', href: 'https://www.nist.gov/itl/ai-risk-management-framework'},
            {label: 'Métricas DORA', href: 'https://dora.dev/guides/dora-metrics/'},
          ],
        },
      ],
      copyright: 'HLP v3',
    },
    prism: {theme: prismThemes.github, darkTheme: prismThemes.vsDark, additionalLanguages: ['bash']},
  } satisfies Preset.ThemeConfig,
};

export default config;
