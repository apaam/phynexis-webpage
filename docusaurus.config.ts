import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeCitation from 'rehype-citation';
import remarkImageAttributes from './src/remark/image-attributes';
import rehypeTableScope from './src/rehype/table-scope';

const baseUrl = '/webpage/';

/**
 * Escape hatch for static files under `static/`: same pattern as Markdown `pathname:///pdf/...`.
 * Link strips `pathname://` and prepends `baseUrl` so the browser loads `/webpage/...`, not `/...`
 * (otherwise `docusaurus serve` redirects `/doxygen/...` → `/webpage/`).
 */
function pathnameForStaticAsset(pathFromStaticRoot: string): string {
  const relative = pathFromStaticRoot.replace(/^\/+/, '');
  return `pathname:///${relative}`;
}

const config: Config = {
  title: 'Phynexis',
  tagline: 'A universal particle engine integrating NetDEM, CFDDEM, and computational mechanics modules',
  favicon: 'img/favicon.svg',

  future: {
    v4: true,
  },

  url: 'https://apaam.github.io',
  baseUrl,
  trailingSlash: true,

  organizationName: 'apaam',
  projectName: 'webpage',

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    format: 'detect',
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh'],
    localeConfigs: {
      en: {
        label: 'English',
      },
      zh: {
        label: '中文',
      },
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          path: 'docs',
          routeBasePath: 'docs',
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/apaam/webpage/edit/main/',
          showLastUpdateTime: true,
          showLastUpdateAuthor: false,
          remarkPlugins: [remarkMath, remarkImageAttributes],
          rehypePlugins: [
            rehypeKatex,
            [rehypeCitation, {bibliography: './static/files/refs.bib'}],
            rehypeTableScope,
          ],
        },
        blog: false,
        theme: {
          customCss: [
            './src/css/custom.css',
            './src/css/product-pages.css',
            './src/css/showcase.css',
          ],
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          {from: '/docs/examples', to: '/docs/showcase'},
          {from: '/docs/examples/index', to: '/docs/showcase'},
          {
            from: '/docs/examples/random-packing',
            to: '/docs/showcase/cases/random-packing',
          },
          {
            from: '/docs/examples/blade-mixing',
            to: '/docs/showcase/cases/blade-mixing',
          },
          {
            from: '/docs/examples/granular-mixing',
            to: '/docs/showcase/cases/granular-mixing',
          },
          {
            from: '/docs/examples/triaxial-compression',
            to: '/docs/showcase/cases/triaxial-compression',
          },
          {
            from: '/docs/examples/angle-of-repose',
            to: '/docs/showcase/cases/angle-of-repose',
          },
          {
            from: '/docs/gallery',
            to: '/docs/showcase/gallery/animations',
          },
          {
            from: '/docs/gallery/animations',
            to: '/docs/showcase/gallery/animations',
          },
          {
            from: '/docs/gallery/snapshots',
            to: '/docs/showcase/gallery/snapshots',
          },
        ],
      },
    ],
  ],

  stylesheets: [
    {
      href: `${baseUrl}assets/katex/katex.min.css`,
      type: 'text/css',
    },
  ],

  headTags: [
    {
      tagName: 'meta',
      attributes: {
        name: 'theme-color',
        content: '#ffffff',
        media: '(prefers-color-scheme: light)',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'theme-color',
        content: '#0c0c0e',
        media: '(prefers-color-scheme: dark)',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preload',
        as: 'image',
        href: `${baseUrl}img/hero-bg.webp`,
        type: 'image/webp',
      },
    },
  ],

  themeConfig: {
    image: 'img/og.jpg',
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Phynexis',
      logo: {
        alt: 'Phynexis',
        src: 'img/logo.svg',
        width: 32,
        height: 32,
      },
      items: [
        {
          to: '/start/',
          label: 'Start',
          position: 'left',
        },
        {
          type: 'dropdown',
          label: 'Docs',
          position: 'left',
          items: [
            {
              to: '/docs/manual/',
              label: 'Manual',
            },
            {
              to: '/docs/python-api/',
              label: 'Python API',
            },
            {
              href: pathnameForStaticAsset('doxygen/html/'),
              label: 'C++ (Doxygen)',
              target: '_blank',
              rel: 'noopener noreferrer',
            },
            {
              to: '/docs/showcase/',
              label: 'Examples & Gallery',
            },
            {
              to: '/agents/',
              label: 'For agents',
            },
            {
              to: '/skills/',
              label: 'Shipped skills',
            },
          ],
        },
        {
          to: '/products/',
          label: 'Products',
          position: 'left',
        },
        {
          to: '/status/',
          label: 'Status',
          position: 'left',
        },
        {
          to: '/releases/',
          label: 'Releases',
          position: 'left',
        },
        {
          to: '/docs/download/',
          position: 'left',
          label: 'Download',
        },
        {
          to: '/docs/about/',
          label: 'About',
          position: 'left',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          title: 'Products',
          items: [
            {label: 'Start here', to: '/start/'},
            {label: 'Overview', to: '/products/'},
            {label: 'Development status', to: '/status/'},
            {label: 'Release notes', to: '/releases/'},
          ],
        },
        {
          title: 'Manual',
          items: [
            {label: 'Manual home', to: '/docs/manual/'},
            {label: 'Installation', to: '/docs/manual/installation/'},
          ],
        },
        {
          title: 'API',
          items: [
            {label: 'Python API', to: '/docs/python-api/'},
            {
              label: 'C++ (Doxygen)',
              href: pathnameForStaticAsset('doxygen/html/'),
              target: '_blank',
              rel: 'noopener noreferrer',
            },
          ],
        },
        {
          title: 'Resources',
          items: [
            {label: 'Examples & Gallery', to: '/docs/showcase/'},
            {label: 'For agents', to: '/agents/'},
            {label: 'Shipped skills', to: '/skills/'},
            {label: 'Download', to: '/docs/download/'},
          ],
        },
        {
          title: 'About',
          items: [
            {label: 'About', to: '/docs/about/'},
            {
              label: 'Contribute',
              href: 'https://github.com/apaam/webpage/blob/main/CONTRIBUTING.md',
            },
            {
              label: 'APAAM lab site',
              href: 'https://lzhshou.github.io/docs/publications/papers/',
            },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Phynexis · APAAM Lab`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['python', 'cpp', 'bash', 'json'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
