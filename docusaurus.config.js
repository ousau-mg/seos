// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Sistema Estadual de Ouvidorias de Saúde do SUS/MG (SEOS/MG)',
  favicon: 'img/LogoOge.png',

  future: {
    v4: true,
  },

  url: 'https://ousau-mg.github.io/',
  baseUrl: '/seos/',
  organizationName: 'SEOS', 
  projectName: 'Site', 
  onBrokenLinks: 'warn',

  i18n: {
    defaultLocale: 'pt-BR',
    locales: ['pt-BR'],
  },

  // Carrega o Tally em todas as páginas do site
  scripts: [
    {
      src: 'https://tally.so/widgets/embed.js',
      async: true,
    },
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
        },
        blog: {
          showReadingTime: true,
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themes: [
    [
      require.resolve("@easyops-cn/docusaurus-search-local"),
      {
        hashed: true,
        language: ["pt"],
        indexDocs: true,
        indexBlog: true,
        indexPages: true,
        highlightSearchTermsOnTargetPage: true,
        searchResultLimits: 8,
        searchResultContextMaxLength: 50,
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/Sistema-Estadual-de-Ouvidorias-do-SUS.png',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      docs: {
        sidebar: {
          hideable: true,
          autoCollapseCategories: false,
        },
      },
      navbar: {
        logo: {
          alt: 'My Site Logo',
          src: 'img/LogoOge.png',
        },
        items: [
          {
            to: '/',
            label: 'Início',
            position: 'left',
            exact: true,
          },
          {
            type: 'doc',
            docId: 'SEOS/Normas_Diretrizes',
            position: 'left',
            label: 'Base de Conhecimento',
          },
          {
            to: '/Trilhas',
            label: 'Trilhas de aprendizagem',
            position: 'left',
          },
        ],
      },
      footer: {
        style: 'dark',
        logo: {
          alt: 'Ouvidoria Geral MG',
          src: 'img/LogoOge.png',
          href: 'https://www.ouvidoriageral.mg.gov.br/',
          width: 100,
        },
        copyright: `Copyright © ${new Date().getFullYear()} SEOS. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;