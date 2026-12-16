import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';

import skillsJson from '@site/src/data/generated/skills.json';
import {useUi} from '@site/src/i18n/ui';
import type {SkillChecks, SkillsData} from '@site/src/types/generated';
import {formatDate, formatDateTime} from '@site/src/utils/formatDate';

const data = skillsJson as unknown as SkillsData;

const CHECK_LABELS: Record<keyof SkillChecks, {en: string; zh: string}> = {
  triggers: {en: 'Triggers', zh: '触发词'},
  install: {en: 'Install', zh: '安装'},
  discovery: {en: 'Discovery', zh: '接口发现'},
  examples: {en: 'Examples', zh: '算例'},
  troubleshooting: {en: 'Troubleshooting', zh: '排错'},
  docs: {en: 'Docs link', zh: '文档入口'},
  feedback: {en: 'Feedback', zh: '反馈'},
};

const COPY = {
  en: {
    eyebrow: 'For agents',
    title: 'Shipped skills',
    lead: 'Each product bundle carries an agent skill. The installer registers a provider; run the two commands below to materialize it in the workspace, then read its SKILL.md before improvising a workflow.',
    installTitle: 'Materialize the skill',
    installNote:
      'The product installer writes the provider entry. If it did not run, the release output prints the exact xiaohe skills register command for the install root.',
    hubNote:
      'Before the product is installed, the Hub phynexis skill is a small dispatcher: it helps choose v0/v1 and install. The packaged skill listed here takes over after install.',
    completeness: 'Completeness',
    passed: 'passed',
    version: 'Version',
    installAs: 'Installs as',
    references: 'References',
    updated: 'Skill updated',
    docs: 'Workflow docs',
    missing: 'Missing',
    feedback: 'Report a skill gap',
    agentGuide: 'Agent guide',
    note: 'A shipped skill is complete when it has triggers, install, discovery, examples, troubleshooting, a documentation link, and a feedback path.',
    generated: 'Generated from the product repositories at',
  },
  zh: {
    eyebrow: '给智能体',
    title: '随包技能',
    lead: '每个产品的安装包都带一份智能体技能。安装时注册 provider；运行下面两条命令把它同步到工作区，再读 SKILL.md，不要凭印象另起一套流程。',
    installTitle: '同步到工作区',
    installNote:
      '产品安装器会写 provider 条目。若没有执行，发布产物会打印对应安装根的 xiaohe skills register 命令。',
    hubNote:
      '产品尚未安装时，Hub 的 phynexis 技能只是一份小调度：帮助选代次和安装；装好后由这里列出的随包技能接管。',
    completeness: '完整度',
    passed: '通过',
    version: '版本',
    installAs: '安装为',
    references: '参考文件',
    updated: '技能更新于',
    docs: '流程文档',
    missing: '缺少',
    feedback: '报告技能缺口',
    agentGuide: '智能体指南',
    note: '随包技能应同时具备：触发词、安装、接口发现、算例、排错、文档入口和反馈路径。',
    generated: '数据来自产品仓，生成于',
  },
};

export default function Skills(): ReactNode {
  const {locale} = useUi();
  const copy = COPY[locale];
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

        <section className="px-section" aria-labelledby="install-heading">
          <div className="px-container">
            <h2 id="install-heading" className="px-section-title">
              {copy.installTitle}
            </h2>
            <pre className="px-code">
              <code>{'xiaohe skills status\nxiaohe skills sync'}</code>
            </pre>
            <p className="px-section-note">{copy.installNote}</p>
            <p className="px-section-note">{copy.hubNote}</p>
          </div>
        </section>

        <section className="px-section" aria-labelledby="skills-heading">
          <div className="px-container">
            <h2 id="skills-heading" className="px-section-title">
              {copy.completeness}
            </h2>
            <div className="px-grid">
              {data.skills.map((skill) => (
                <article className="px-card" key={skill.product}>
                  <div className="px-card-head">
                    <h3 className="px-card-title">{skill.skill}</h3>
                    <span className="px-chip px-chip--beta">
                      v{skill.version}
                    </span>
                    <span
                      className={`px-chip ${
                        skill.passed === skill.total
                          ? 'px-chip--stable'
                          : 'px-chip--wip'
                      }`}>
                      {skill.passed}/{skill.total} {copy.passed}
                    </span>
                  </div>
                  <p className="px-card-summary">{skill.description}</p>
                  <p className="px-card-meta">
                    <span>{skill.product_label}</span>
                    <span>
                      {copy.installAs}: {skill.install_as}
                    </span>
                    <span>
                      {copy.references}: {skill.references}
                    </span>
                    <span>
                      {copy.updated} {formatDate(skill.updated, locale)}
                    </span>
                  </p>
                  <div className="px-card-head">
                    {(Object.keys(skill.checks) as Array<keyof SkillChecks>).map(
                      (key) => (
                        <span
                          key={key}
                          className={`px-chip ${
                            skill.checks[key]
                              ? 'px-chip--stable'
                              : 'px-chip--wip'
                          }`}>
                          {skill.checks[key] ? '✓ ' : '✕ '}
                          {CHECK_LABELS[key][locale]}
                        </span>
                      ),
                    )}
                  </div>
                  <div className="px-card-actions">
                    {skill.docs ? (
                      <Link to={skill.docs}>{copy.docs}</Link>
                    ) : null}
                    <a href={feedback}>{copy.feedback}</a>
                  </div>
                </article>
              ))}
            </div>
            <p className="px-section-note">{copy.note}</p>
            <p className="px-provenance">
              {copy.generated} {formatDateTime(data.generated_at, locale)} UTC.
            </p>
            <p className="px-back">
              <Link to="/agents/">{copy.agentGuide}</Link>
            </p>
          </div>
        </section>
      </main>
    </Layout>
  );
}
