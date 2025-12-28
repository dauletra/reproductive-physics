// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Re-productive',
  tagline: 'Физика пәні бойынша ЖИ арқылы тапсырма құрастыру әдістемесі және дайын тапсырмалар базасы',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://re-productive.web.app',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For Firebase hosting deployment
  baseUrl: '/',

  // Project config
  organizationName: 'dauletra',
  projectName: 'reproductive-physics',

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'ru',
    locales: ['ru'],
  },

  themes: [
      [
        '@easyops-cn/docusaurus-search-local',
        {
          hashed: true,
          language: ['ru'],
          indexDocs: true,
          indexBlog: false,
          indexPages: false,
          docsRouteBasePath: '/docs',
          searchBarPosition: 'right',
        }
      ]
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js'
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/docusaurus-social-card.jpg',
      colorMode: {
        defaultMode: 'light',
        disableSwitch: true,
        respectPrefersColorScheme: false,
      },
      navbar: {
        title: 'Re-productive',
        logo: {
          alt: 'Re-productive Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'dropdown',
            position: 'left',
            label: 'Тапсырмалар',
            items: [
              {
                type: 'docSidebar',
                sidebarId: 'interactiveSidebar',
                label: 'Интерактивті жаттығулар'
              },
              {
                type: 'docSidebar',
                sidebarId: 'functionalSidebar',
                label: 'Функционалдық тапсырмалар'
              },
              {
                type: 'docSidebar',
                sidebarId: 'creativeSidebar',
                label: 'Шығармашылық тапсырмалар'
              }
            ]
          },
          {
            type: 'docSidebar',
            sidebarId: 'methodologySidebar',
            position: 'left',
            label: 'Әдістеме',
          },
          {
            type: 'docSidebar',
            sidebarId: 'physicsSidebar',
            position: 'left',
            label: 'Оқулық'
          },
          {
            to: 'https://instagram.com/daulet.fa',
            label: 'Instagram',
            position: 'right'
          }
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Тапсырмалар',
            items: [
              {
                label: 'Интерактивті жаттығулар',
                to: '/docs/prepared-tasks/interactive',
              },
              {
                label: 'Функционалдық тапсырмалар',
                to: '/docs/prepared-tasks/functional',
              },
              {
                label: 'Шығармашылық тапсырмалар',
                to: '/docs/prepared-tasks/creative',
              },
            ],
          },
          {
            title: 'Әдістеме',
            items: [
              {
                label: 'Репродуктивті әдістер',
                to: '/docs/metodology/reproductive',
              },
              {
                label: 'Өндірістік әдістер',
                to: '/docs/metodology/productive',
              },
              {
                label: 'Қосымша материалдар',
                to: '/docs/metodology/miscellaneous',
              },
            ],
          },
          {
            title: 'Байланыс',
            items: [
              {
                label: 'Instagram',
                href: 'https://instagram.com/daulet.fa',
              },
              {
                label: 'Негізгі бет',
                to: '/',
              },
            ],
          },
        ],
        copyright: `© ${new Date().getFullYear()} Re-productive. Барлық құқықтар қорғалған.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
