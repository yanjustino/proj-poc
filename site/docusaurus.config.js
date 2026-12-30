// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

const VERSAO = '0.3.16';

// O endereço do GitHub Pages pode ser trocado sem mexer no código:
// SITE_URL=https://docs.empresa.com.br BASE_URL=/ npm run build
const SITE_URL = process.env.SITE_URL || 'https://mh-language.github.io';
const BASE_URL = process.env.BASE_URL || '/senpai/';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Senpai',
  tagline: 'Um arquiteto de software que mora no seu notch.',
  favicon: 'img/favicon-32.png',

  url: SITE_URL,
  baseUrl: BASE_URL,
  organizationName: 'mh-language',
  projectName: 'senpai',
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'pt-BR',
    locales: ['pt-BR'],
  },

  customFields: {
    versao: VERSAO,
  },

  clientModules: ['./src/fonts.js'],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: 'docs',
          sidebarPath: './sidebars.js',
          breadcrumbs: true,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      /** @type {import('@easyops-cn/docusaurus-search-local').PluginOptions} */
      ({
        hashed: true,
        language: ['pt'],
        indexBlog: false,
        docsRouteBasePath: '/docs',
        highlightSearchTermsOnTargetPage: true,
        searchResultLimits: 8,
        searchBarShortcutHint: true,
        searchBarPosition: 'right',
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/logo-512.png',
      metadata: [
        {name: 'keywords', content: 'Senpai, arquitetura C4, backlog, handoff, requisitos, ADR'},
      ],
      colorMode: {
        defaultMode: 'dark',
        disableSwitch: false,
        respectPrefersColorScheme: false,
      },
      announcementBar: {
        id: `versao-${VERSAO}`,
        content: `<b>Senpai ${VERSAO}</b> para Windows, Mac e Linux: links lidos nas Ideias e uma tela de geração que diz o que está acontecendo. <a href="${BASE_URL}docs/referencia/novidades">Ver as novidades →</a>`,
        backgroundColor: '#1a0f07',
        textColor: '#ffd9bd',
        isCloseable: true,
      },
      docs: {
        sidebar: {
          hideable: true,
          autoCollapseCategories: false,
        },
      },
      navbar: {
        title: 'Senpai',
        hideOnScroll: false,
        logo: {
          alt: 'Senpai',
          src: 'img/logo.png',
        },
        items: [
          {type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Documentação'},
          {to: '/docs/funcionalidades', label: 'Funcionalidades', position: 'left'},
          {to: '/docs/comecar/download', label: 'Download', position: 'left'},
          {
            to: '/docs/referencia/novidades',
            label: `v${VERSAO}`,
            position: 'right',
            className: 'navbar-versao',
          },
          {
            href: 'https://github.com/mh-language/senpai',
            position: 'right',
            className: 'navbar-github',
            'aria-label': 'Repositório no GitHub',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Começar',
            items: [
              {label: 'O que é o Senpai', to: '/docs/intro'},
              {label: 'Download', to: '/docs/comecar/download'},
              {label: 'Instalação', to: '/docs/comecar/instalacao'},
              {label: 'Primeiros passos', to: '/docs/comecar/primeiros-passos'},
              {label: 'Evoluir um sistema', to: '/docs/comecar/evoluir-um-sistema'},
            ],
          },
          {
            title: 'Funcionalidades',
            items: [
              {label: 'O Dot', to: '/docs/funcionalidades/dot'},
              {label: 'Arquitetura C4', to: '/docs/funcionalidades/arquitetura'},
              {label: 'Backlog', to: '/docs/funcionalidades/backlog'},
              {label: 'Evolução', to: '/docs/funcionalidades/evolucao'},
            ],
          },
          {
            title: 'Mais',
            items: [
              {label: `Novidades da ${VERSAO}`, to: '/docs/referencia/novidades'},
              {label: 'Apresentação animada', href: 'pathname:///apresentacao/'},
              {label: 'GitHub', href: 'https://github.com/mh-language/senpai'},
            ],
          },
        ],
        copyright: `Senpai ${VERSAO} · Documentação feita com Docusaurus`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.oneDark,
        additionalLanguages: ['bash', 'powershell', 'json'],
      },
    }),
};

export default config;
