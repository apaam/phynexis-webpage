import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';

import {useUi} from '@site/src/i18n/ui';

const COPY = {
  en: {
    eyebrow: 'For agents',
    title: 'Read the site as an agent',
    lead: 'Users and the development team work through agents. This page is the protocol: where to read, how to match versions, and where the shipped skills live.',
    readTitle: 'Read order',
    readSteps: [
      'Read /llms.txt for the curated entry points.',
      'Read /docs-index.json for every page, description, English and Chinese URLs, product, and version.',
      'Fetch /raw/docs/... or /raw/zh/docs/... when you need the exact source of one page.',
      'Use /llms-full.txt only when you need the whole English documentation in one pass.',
    ],
    endpointsTitle: 'Machine-readable endpoints',
    endpointColumns: ['Endpoint', 'Purpose'],
    endpoints: [
      ['/llms.txt', 'Curated entry points and links'],
      ['/docs-index.json', 'Every page with title, description, English/Chinese URLs, product, and version'],
      ['/llms-full.txt', 'Full English documentation in one file'],
      ['/raw/docs/...', 'Raw English Markdown source for a page'],
      ['/raw/zh/docs/...', 'Raw Chinese Markdown source for a page'],
      ['/AGENTS.md', 'Short protocol for agents'],
      ['/skills/', 'Skills shipped with each product'],
    ],
    versionTitle: 'Match the installed version',
    versionBody:
      'The site describes the versions on /status/. On the target machine, check the installed product before following command examples:',
    skillsTitle: 'Load the shipped skill',
    skillsBody:
      'Each product installs a provider and materializes its skill in the workspace. Run both commands, then read the skill before improvising a workflow:',
    skillsNote:
      'The skill appears under .agents/skills/<name>/. See the shipped-skills page for the current list and completeness checks.',
    discoveryTitle: 'Discover at runtime',
    discoveryBody:
      'CLI signatures come from --help; Python signatures come from dir() and help(). Do not copy a signature from a page without checking the installed version.',
    teamTitle: 'For the development team',
    teamBody:
      'Each product repository carries its own AGENTS.md, user skill, and private ops skill. The public site is the user-facing surface; build and release workflows stay in the repository skills.',
    feedbackTitle: 'Close the loop',
    feedbackBody:
      'If a page or skill is wrong, missing, or does not match the installed version, open an issue with the product, version, skill, page URL, what you tried, and what happened.',
    feedbackLink: 'Open a documentation or skill issue',
    skillsLink: 'Shipped skills',
  },
  zh: {
    eyebrow: '给智能体',
    title: '把网站当作智能体的入口',
    lead: '用户和研发团队都通过智能体工作。本页给出协议：先读哪里、怎么对齐版本、随包技能在哪里。',
    readTitle: '阅读顺序',
    readSteps: [
      '先读 /llms.txt，拿精选入口。',
      '再读 /docs-index.json，拿每页的标题、描述、URL、原始 Markdown 地址、产品与版本。',
      '需要某一页的原文时，取 /raw/docs/...。',
      '只有在需要整份文档时，才用 /llms-full.txt。',
    ],
    endpointsTitle: '机器可读入口',
    endpointColumns: ['入口', '用途'],
    endpoints: [
      ['/llms.txt', '精选入口与链接'],
      ['/docs-index.json', '每页的标题、描述、中英文 URL、产品与版本'],
      ['/llms-full.txt', '整份英文文档合在一个文件里'],
      ['/raw/docs/...', '单页的英文原始 Markdown'],
      ['/raw/zh/docs/...', '单页的中文原始 Markdown'],
      ['/AGENTS.md', '给智能体的简短协议'],
      ['/skills/', '随各产品分发的技能'],
    ],
    versionTitle: '对齐已安装版本',
    versionBody:
      '网站描述的是 /status/ 上的版本。在目标机器上，先确认已安装产品，再照命令示例执行：',
    skillsTitle: '加载随包技能',
    skillsBody:
      '每个产品安装时会注册 provider，并把技能同步进工作区。先跑下面两条命令，再读技能，不要凭印象另起流程：',
    skillsNote:
      '技能会出现在 .agents/skills/<name>/。当前技能列表和完整度检查见“随包技能”页。',
    discoveryTitle: '运行时自描述',
    discoveryBody:
      'CLI 签名以 --help 为准，Python 签名以 dir() 和 help() 为准。不要从网页抄一个签名就当成当前版本的接口。',
    teamTitle: '给研发团队',
    teamBody:
      '每个产品仓都有自己的 AGENTS.md、用户技能和私有运维技能。公开网站面向用户；构建与发布流程留在仓库技能里。',
    feedbackTitle: '形成反馈闭环',
    feedbackBody:
      '如果某页或某个技能有错、缺失，或与已安装版本对不上，请开 issue，带上产品、版本、技能、页面 URL、你做了什么、发生了什么。',
    feedbackLink: '报告文档或技能问题',
    skillsLink: '随包技能',
  },
};

export default function Agents(): ReactNode {
  const {locale} = useUi();
  const copy = COPY[locale];
  const endpointHrefs = [
    'pathname:///llms.txt',
    'pathname:///docs-index.json',
    'pathname:///llms-full.txt',
    null,
    null,
    'pathname:///AGENTS.md',
    '/skills/',
  ];
  const feedback =
    'https://github.com/apaam/phynexis-webpage/issues/new?template=docs-skill-gap.yml';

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

        <section className="px-section" aria-labelledby="read-heading">
          <div className="px-container">
            <h2 id="read-heading" className="px-section-title">
              {copy.readTitle}
            </h2>
            <ol className="px-role-list">
              {copy.readSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </section>

        <section className="px-section" aria-labelledby="endpoints-heading">
          <div className="px-container">
            <h2 id="endpoints-heading" className="px-section-title">
              {copy.endpointsTitle}
            </h2>
            <div className="px-table-wrap">
              <table className="px-table">
                <caption className="px-sr-only">{copy.endpointsTitle}</caption>
                <thead>
                  <tr>
                    {copy.endpointColumns.map((column) => (
                      <th scope="col" key={column}>
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {copy.endpoints.map(([path, purpose], index) => {
                    const href = endpointHrefs[index];
                    return (
                      <tr key={path}>
                        <td>
                          {href ? (
                            <Link to={href}>{path}</Link>
                          ) : (
                            <code>{path}</code>
                          )}
                        </td>
                        <td>{purpose}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="px-section" aria-labelledby="version-heading">
          <div className="px-container">
            <h2 id="version-heading" className="px-section-title">
              {copy.versionTitle}
            </h2>
            <p className="px-lead">{copy.versionBody}</p>
            <pre className="px-code">
              <code>
                {'phynexis-v1 --version\nphynexis-graph --version\nphynexis-viewer --version'}
              </code>
            </pre>
          </div>
        </section>

        <section className="px-section" aria-labelledby="skills-heading">
          <div className="px-container">
            <h2 id="skills-heading" className="px-section-title">
              {copy.skillsTitle}
            </h2>
            <p className="px-lead">{copy.skillsBody}</p>
            <pre className="px-code">
              <code>{'xiaohe skills status\nxiaohe skills sync'}</code>
            </pre>
            <p className="px-section-note">{copy.skillsNote}</p>
            <p className="px-back">
              <Link to="/skills/">{copy.skillsLink}</Link>
            </p>
          </div>
        </section>

        <section className="px-section" aria-labelledby="discovery-heading">
          <div className="px-container">
            <h2 id="discovery-heading" className="px-section-title">
              {copy.discoveryTitle}
            </h2>
            <p className="px-lead">{copy.discoveryBody}</p>
          </div>
        </section>

        <section className="px-section" aria-labelledby="team-heading">
          <div className="px-container">
            <h2 id="team-heading" className="px-section-title">
              {copy.teamTitle}
            </h2>
            <p className="px-lead">{copy.teamBody}</p>
          </div>
        </section>

        <section className="px-section" aria-labelledby="feedback-heading">
          <div className="px-container">
            <h2 id="feedback-heading" className="px-section-title">
              {copy.feedbackTitle}
            </h2>
            <p className="px-lead">{copy.feedbackBody}</p>
            <p className="px-back">
              <a href={feedback}>{copy.feedbackLink}</a>
            </p>
          </div>
        </section>
      </main>
    </Layout>
  );
}
