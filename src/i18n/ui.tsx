import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

export type Locale = 'en' | 'zh';

/**
 * Interface strings for the pages that are generated from product metadata.
 * Page-specific prose stays next to the page; this object holds the labels
 * shared by several components.
 */
const UI = {
  en: {
    common: {
      docs: 'Docs',
      releaseNotes: 'Release notes',
      download: 'Download',
      released: 'Released',
      updated: 'Updated',
      backToProducts: 'Back to products',
      developmentStatus: 'Development status',
      products: 'Products',
      startHere: 'Start here',
      open: 'Open',
      notDocumented: 'Not yet documented',
    },
    chips: {
      stable: 'Stable',
      beta: 'Beta',
      dev: 'Dev',
      maintenance: 'Maintenance',
      planned: 'Planned',
      wip: 'In progress',
      deprecated: 'Deprecated',
      minor: 'Minor',
      major: 'Major',
      blocker: 'Blocker',
    },
    provenance: {
      prefix: 'Data as of',
      suffix:
        "UTC. Aggregated from each product repository's status metadata and git tags. Release notes are shown in English.",
    },
    products: {
      eyebrow: 'Phynexis product family',
      title: 'Products',
      lead: 'One engine, one graph layer, and one viewer. Each product is in active development; the version and channel below are pulled from its own repository rather than copied by hand.',
      current: 'Current products',
    },
    status: {
      eyebrow: 'Development',
      title: 'Development status',
      lead: 'The single place to check what each product can do today, what is in progress, and what is known to be rough. Each product owns its status file; this page only aggregates it.',
      legend: 'Status legend',
      caption: 'feature status',
      feature: 'Feature',
      statusColumn: 'Status',
      documentation: 'Documentation',
      milestone: 'Milestone',
      noMilestone: 'No milestone published.',
      target: 'Target',
      platforms: 'Platforms',
      knownIssues: 'Known issues',
      since: 'since',
      lastUpdate: 'Last status update',
      syncFailed: 'Last sync failed; showing the previous data.',
    },
    releases: {
      eyebrow: 'Releases',
      title: 'Release notes',
      lead: 'What changed in each product, newest first. Notes are generated from git tags and conventional commit subjects, or curated in the product repository when a release needs a public summary.',
      curated: 'Curated release notes',
      generated: 'Generated from git tags and conventional commits',
      inProgress: 'In progress',
      unreleased: 'Unreleased',
      features: 'Features',
      fixes: 'Fixes',
      performance: 'Performance',
      empty: 'No releases published yet.',
      englishNote:
        'Release entries are generated from English commit subjects and are shown in English.',
    },
    showcase: {
      lead: 'Run a case, then see what it produces. Runnable Python examples and the animation gallery live together here; filter by type, or open a case to copy the script.',
      browseHeading: 'Browse the collection',
      filterLabel: 'Filter examples and gallery',
      all: 'All',
      cases: 'Cases',
      animations: 'Animations',
      snapshots: 'Snapshots',
      caseLabel: 'Runnable case',
      forthcomingLabel: 'Script forthcoming',
      animationLabel: 'Animation',
      snapshotLabel: 'Snapshot',
      openCase: 'Open case',
      watch: 'Watch',
      browse: 'Browse',
      empty: 'No items in this view yet.',
      items: 'items',
    },
  },
  zh: {
    common: {
      docs: '文档',
      releaseNotes: '发布记录',
      download: '下载',
      released: '发布于',
      updated: '更新于',
      backToProducts: '返回产品',
      developmentStatus: '研发状态',
      products: '产品',
      startHere: '从这里开始',
      open: '打开',
      notDocumented: '暂无文档',
    },
    chips: {
      stable: '稳定',
      beta: '测试版',
      dev: '开发版',
      maintenance: '维护版',
      planned: '计划中',
      wip: '进行中',
      deprecated: '已弃用',
      minor: '次要',
      major: '主要',
      blocker: '阻塞',
    },
    provenance: {
      prefix: '数据截至',
      suffix:
        '（UTC）。来自各产品仓库的状态元数据与 git 标签；自动生成的发布记录暂以英文展示。',
    },
    products: {
      eyebrow: 'Phynexis 产品族',
      title: '产品',
      lead: '一个引擎、一层图、一个查看器。各产品均在持续研发；下面的版本与阶段来自各自仓库，不靠人工抄写。',
      current: '当前产品',
    },
    status: {
      eyebrow: '研发',
      title: '研发状态',
      lead: '集中查看每个产品今天能做什么、正在做什么、哪里还比较粗糙。各产品维护自己的状态文件，本页只做聚合。',
      legend: '状态图例',
      caption: '功能状态',
      feature: '功能',
      statusColumn: '状态',
      documentation: '文档',
      milestone: '里程碑',
      noMilestone: '尚未公布里程碑。',
      target: '目标',
      platforms: '平台',
      knownIssues: '已知问题',
      since: '始于',
      lastUpdate: '状态更新于',
      syncFailed: '上次同步失败，显示的是上一版数据。',
    },
    releases: {
      eyebrow: '发布',
      title: '发布记录',
      lead: '每个产品改了什么，按时间倒序。记录来自 git tag 与提交主题，或在产品仓中人工撰写的版本摘要。',
      curated: '人工整理的发布记录',
      generated: '由 git tag 与提交主题生成',
      inProgress: '进行中',
      unreleased: '未发布',
      features: '新功能',
      fixes: '修复',
      performance: '性能',
      empty: '尚未发布版本。',
      englishNote:
        '自动生成的发布条目来自英文提交主题，暂以英文展示。',
    },
    showcase: {
      lead: '先跑一个算例，再看它产出什么。可运行的 Python 算例与动画图库放在一起；按类型筛选，或打开算例复制脚本。',
      browseHeading: '浏览合集',
      filterLabel: '筛选算例与图库',
      all: '全部',
      cases: '算例',
      animations: '动画',
      snapshots: '快照',
      caseLabel: '可运行算例',
      forthcomingLabel: '脚本待补',
      animationLabel: '动画',
      snapshotLabel: '快照',
      openCase: '打开算例',
      watch: '观看',
      browse: '浏览',
      empty: '这个视图里暂时没有内容。',
      items: '项',
    },
  },
};

export function useUi() {
  const {i18n} = useDocusaurusContext();
  const locale: Locale = i18n.currentLocale === 'zh' ? 'zh' : 'en';
  return {locale, t: UI[locale]};
}

export function localized<T>(english: T, chinese: T | undefined, locale: Locale): T {
  return locale === 'zh' && chinese !== undefined ? chinese : english;
}
