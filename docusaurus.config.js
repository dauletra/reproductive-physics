// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Faraday',
  tagline: 'Физика пәні бойынша ЖИ арқылы тапсырма құрастыру әдістемесі және дайын тапсырмалар базасы',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://your-docusaurus-site.example.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'dauletra', // Usually your GitHub org/user name.
  projectName: 'reproductive-physics', // Usually your repo name.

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
          language: ['ru', 'en'],
          indexDocs: true,
          indexBlog: true,
          indexPages: false,
          docsRouteBasePath: '/docs',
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
        title: 'Макс Планк',
        logo: {
          alt: 'Faraday Logo',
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
            sidebarId: 'documentsSidebar',
            position: 'left',
            label: 'Құжаттар'
          },
          {
            to: 'https://instagram.com/daulet.fa',
            label: 'Instagram',
            position: 'right'
          }
        ],
      },
      docs: {
        showLastUpdateTime: true,
        showLastUpdateAuthor: false,
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Ережелер',
            items: [
              {
                label: 'Пайдалану шарттары',
                to: '/docs/intro',
              },
              {
                label: 'Авторлық құқық',
                to: '/docs/intro',
              },
            ],
          },
          {
            title: 'Кері байланыс',
            items: [
              {
                label: 'Instagram',
                href: 'https://stackoverflow.com/questions/tagged/docusaurus',
              },
              {
                label: 'Telegram',
                href: 'https://discordapp.com/invite/docusaurus',
              },
              {
                label: 'Youtube',
                href: 'https://x.com/docusaurus',
              },
            ],
          },
          {
            title: 'Проект туралы',
            items: [
              {
                label: 'Жалпы ақпарат',
                to: '/about',
              },
              {
                label: 'Проект жетекшісі',
                to: '/creator',
              },
              {
                label: 'Барлық авторлар',
                href: '/all-authors',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Фарадей, Тараз`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
