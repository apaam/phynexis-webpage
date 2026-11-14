import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';

import {useUi} from '@site/src/i18n/ui';

type RoleLink = {
  label: string;
  to: string;
};

type Role = {
  id: string;
  title: string;
  body: string;
  links: RoleLink[];
  cta: RoleLink;
};

type Copy = {
  eyebrow: string;
  title: string;
  lead: string;
  pathsHeading: string;
  roles: Role[];
  tableTitle: string;
  columns: [string, string, string];
  rows: Array<[string, string, string]>;
  languageNote: string;
  backLinks: RoleLink[];
};

const START: Record<'en' | 'zh', Copy> = {
  en: {
    eyebrow: 'Start here',
    title: 'Find your path',
    lead: 'Three or four pages matter for your role; the rest can wait. Pick a path and bookmark what you will use every day.',
    pathsHeading: 'Choose by role',
    roles: [
      {
        id: 'new',
        title: 'New to Phynexis',
        body: 'Orient yourself, install the engine, and run one small case. Read the concepts only when you need them.',
        links: [
          {label: 'Product overview', to: '/products/'},
          {label: 'Installation', to: '/docs/manual/installation/'},
          {
            label: 'First example: random packing',
            to: '/docs/showcase/cases/random-packing/',
          },
          {label: 'DEM basics', to: '/docs/manual/dem-basics/'},
        ],
        cta: {
          label: 'Install and run a first case',
          to: '/docs/manual/installation/',
        },
      },
      {
        id: 'daily',
        title: 'Use it every day',
        body: 'Check what works now, what changed, and the exact API you need. Bookmark Development status and Release notes.',
        links: [
          {label: 'Development status', to: '/status/'},
          {label: 'Release notes', to: '/releases/'},
          {label: 'Manual', to: '/docs/manual/'},
          {label: 'Python API', to: '/docs/python-api/'},
        ],
        cta: {label: 'Open development status', to: '/status/'},
      },
      {
        id: 'developer',
        title: 'Develop or contribute',
        body: 'Read the developer guide and design notes, then follow the contribution workflow.',
        links: [
          {label: 'Developer guide', to: '/docs/manual/developer-manual/'},
          {label: 'Fields design notes', to: '/docs/manual/dev-design/fields/'},
          {label: 'Development status', to: '/status/'},
          {
            label: 'Contributing',
            to: 'https://github.com/apaam/webpage/blob/main/CONTRIBUTING.md',
          },
        ],
        cta: {
          label: 'Read the contribution guide',
          to: 'https://github.com/apaam/webpage/blob/main/CONTRIBUTING.md',
        },
      },
      {
        id: 'evaluate',
        title: 'Evaluate or license',
        body: 'See the product family, download options, and how to contact the lab.',
        links: [
          {label: 'Product overview', to: '/products/'},
          {label: 'Download', to: '/docs/download/'},
          {label: 'About and licensing', to: '/docs/about/'},
        ],
        cta: {label: 'See download options', to: '/docs/download/'},
      },
    ],
    tableTitle: 'Which tab when',
    columns: ['Page', 'Answers', 'Check it'],
    rows: [
      ['Start', 'Where to begin for your role', 'First visit, or when you feel lost'],
      ['Status', 'What works now, milestone, known issues', 'Every day'],
      ['Releases', 'What changed since your version', 'After an update'],
      ['Docs', 'Install, run, concepts', 'While setting up or troubleshooting'],
      ['API', 'Classes, methods, signatures', 'While coding'],
      [
        'Examples & gallery',
        'Runnable cases and visual results',
        'When starting a new case or showing results',
      ],
      ['Products', 'Family overview and entry points', 'When choosing a product'],
      ['Download', 'Installers, PDFs, packages', 'Before installing'],
      [
        'For agents',
        'Read order, version checks, shipped skills',
        'When working through an agent',
      ],
    ],
    languageNote:
      'The interface and product status pages are available in Chinese and English. Curated release notes are translated; auto-generated entries remain English. Documentation pages are English-first; two theory pages are Chinese drafts.',
    backLinks: [
      {label: 'Product overview', to: '/products/'},
      {label: 'Manual', to: '/docs/manual/'},
      {label: 'For agents', to: '/agents/'},
    ],
  },
  zh: {
    eyebrow: '从这里开始',
    title: '选择你的路径',
    lead: '每个角色真正需要看的只有三四个页面，其余可以等。选一条路径，把每天要用的收藏起来。',
    pathsHeading: '按角色选择',
    roles: [
      {
        id: 'new',
        title: '第一次接触 Phynexis',
        body: '先了解产品族、安装引擎、跑一个小算例；概念等到需要时再读。',
        links: [
          {label: '产品总览', to: '/products/'},
          {label: '安装', to: '/docs/manual/installation/'},
          {
            label: '第一个算例：随机堆积',
            to: '/docs/showcase/cases/random-packing/',
          },
          {label: 'DEM 基础', to: '/docs/manual/dem-basics/'},
        ],
        cta: {label: '安装并跑第一个算例', to: '/docs/manual/installation/'},
      },
      {
        id: 'daily',
        title: '日常使用',
        body: '看当前能做什么、最近改了什么、需要的确切 API；把“研发状态”和“发布记录”加入收藏。',
        links: [
          {label: '研发状态', to: '/status/'},
          {label: '发布记录', to: '/releases/'},
          {label: '使用手册', to: '/docs/manual/'},
          {label: 'Python API', to: '/docs/python-api/'},
        ],
        cta: {label: '打开研发状态', to: '/status/'},
      },
      {
        id: 'developer',
        title: '开发或贡献',
        body: '读开发者指南和设计笔记，再按贡献流程提交。',
        links: [
          {label: '开发者指南', to: '/docs/manual/developer-manual/'},
          {label: 'Fields 设计笔记', to: '/docs/manual/dev-design/fields/'},
          {label: '研发状态', to: '/status/'},
          {
            label: '参与贡献',
            to: 'https://github.com/apaam/webpage/blob/main/CONTRIBUTING.md',
          },
        ],
        cta: {
          label: '阅读贡献指南',
          to: 'https://github.com/apaam/webpage/blob/main/CONTRIBUTING.md',
        },
      },
      {
        id: 'evaluate',
        title: '评估或许可',
        body: '看产品族、下载方式，以及如何联系实验室。',
        links: [
          {label: '产品总览', to: '/products/'},
          {label: '下载', to: '/docs/download/'},
          {label: '关于与许可', to: '/docs/about/'},
        ],
        cta: {label: '查看下载选项', to: '/docs/download/'},
      },
    ],
    tableTitle: '哪个标签页什么时候看',
    columns: ['页面', '回答什么', '什么时候看'],
    rows: [
      ['从这里开始', '按角色找到入口', '第一次访问，或找不到方向时'],
      ['研发状态', '今天能做什么、里程碑、已知问题', '每天'],
      ['发布记录', '相对你当前版本改了什么', '升级后'],
      ['文档', '安装、运行、概念', '配置或排错时'],
      ['API', '类、方法、签名', '写代码时'],
      ['算例与图库', '可运行的算例与可视化结果', '开始新算例或展示结果时'],
      ['产品', '产品族与入口', '选择产品时'],
      ['下载', '安装包、PDF、发布包', '安装前'],
      ['智能体入口', '阅读顺序、版本对齐、随包技能', '用智能体工作时'],
    ],
    languageNote:
      '界面与产品状态页提供中英文；发布记录中人工整理的部分为中文，自动生成部分为英文；文档正文以英文为主，两篇理论草稿为中文。',
    backLinks: [
      {label: '产品总览', to: '/products/'},
      {label: '使用手册', to: '/docs/manual/'},
      {label: '智能体指南', to: '/agents/'},
    ],
  },
};

export default function Start(): ReactNode {
  const {locale} = useUi();
  const copy = START[locale];

  return (
    <Layout title={copy.title} description={copy.lead}>
      <main className="px-main">
        <header className="px-hero">
          <div className="px-container">
            <p className="px-eyebrow">{copy.eyebrow}</p>
            <h1 className="px-title">{copy.title}</h1>
            <p className="px-lead">{copy.lead}</p>
          </div>
        </header>

        <section className="px-section" aria-labelledby="paths-heading">
          <div className="px-container">
            <h2 id="paths-heading" className="px-section-title">
              {copy.pathsHeading}
            </h2>
            <div className="px-role-grid">
              {copy.roles.map((role) => (
                <article className="px-card px-role-card" key={role.id}>
                  <h3 className="px-card-title">{role.title}</h3>
                  <p className="px-card-summary">{role.body}</p>
                  <ul className="px-role-list">
                    {role.links.map((link) => (
                      <li key={link.to}>
                        <Link to={link.to}>{link.label}</Link>
                      </li>
                    ))}
                  </ul>
                  <p className="px-role-cta">
                    <Link to={role.cta.to}>{role.cta.label}</Link>
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-section" aria-labelledby="which-tab-heading">
          <div className="px-container">
            <h2 id="which-tab-heading" className="px-section-title">
              {copy.tableTitle}
            </h2>
            <div
              className="px-table-wrap"
              role="region"
              aria-label={copy.tableTitle}
              tabIndex={0}>
              <table className="px-table">
                <caption className="px-sr-only">{copy.tableTitle}</caption>
                <thead>
                  <tr>
                    {copy.columns.map((column) => (
                      <th scope="col" key={column}>
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {copy.rows.map((row) => (
                    <tr key={row[0]}>
                      <td>
                        <strong>{row[0]}</strong>
                      </td>
                      <td>{row[1]}</td>
                      <td>{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="px-section">
          <div className="px-container">
            <p className="px-section-note">{copy.languageNote}</p>
            <p className="px-back">
              {copy.backLinks.map((link, index) => (
                <span key={link.to}>
                  {index > 0 ? <span aria-hidden> · </span> : null}
                  <Link to={link.to}>{link.label}</Link>
                </span>
              ))}
            </p>
          </div>
        </section>
      </main>
    </Layout>
  );
}
