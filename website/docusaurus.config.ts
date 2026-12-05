import type {Config} from '@docusaurus/types';
import type {Options, ThemeConfig} from '@docusaurus/preset-classic';

// This is the only base-path input; Docusaurus exposes it to every client component.
const baseUrl = process.env.DOCS_BASE_PATH ?? '/SOC_BOT/';
if (!/^\/(?:[A-Za-z0-9_-]+\/)*$/.test(baseUrl)) throw new Error('DOCS_BASE_PATH must start and end with / and contain safe path segments.');

const config: Config = {
  title: 'SOC Bot', tagline: 'Architecture and implementation notes',
  url: 'https://alvin-janton.github.io', baseUrl, trailingSlash: true,
  organizationName: 'Alvin-Janton', projectName: 'SOC_BOT',
  onBrokenLinks: 'throw', markdown: {hooks: {onBrokenMarkdownLinks: 'throw'}},
  i18n: {defaultLocale: 'en', locales: ['en']},
  plugins: ['./plugins/safe-fragments/index.cjs'],
  presets: [['classic', {
    docs: {routeBasePath: '/', sidebarPath: './sidebars.ts', showLastUpdateAuthor: false, showLastUpdateTime: false},
    blog: false, pages: false,
    theme: {customCss: './src/css/custom.css'},
  } satisfies Options]],
  themeConfig: {
    docs: {sidebar: {hideable: true}},
    colorMode: {defaultMode: 'light', respectPrefersColorScheme: true},
    navbar: {title: 'SOC Bot', items: [
      {to: '/architecture/', label: 'Architecture', position: 'left'},
      {type: 'search', position: 'right'},
      {href: 'https://github.com/Alvin-Janton/SOC_BOT', label: 'Repository', position: 'right'},
    ]},
    footer: {style: 'light', copyright: 'SOC Bot · Source-derived documentation · Local review, not published'},
    tableOfContents: {minHeadingLevel: 2, maxHeadingLevel: 3},
  } satisfies ThemeConfig,
};
export default config;
