/**
 * Curated index for /docs/showcase/.
 *
 * Cases are runnable (or explicitly marked forthcoming) Python scripts. Gallery
 * entries are short clips; their posters are vendored under
 * static/img/showcase/gallery, while the clips themselves stream from Tencent
 * Cloud VOD.
 */

export type ShowcaseKind = 'case' | 'animation' | 'snapshot';
export type ShowcaseStatus = 'runnable' | 'forthcoming' | 'available';

export interface ShowcaseItem {
  id: string;
  kind: ShowcaseKind;
  status: ShowcaseStatus;
  title: string;
  title_zh: string;
  summary?: string;
  summary_zh?: string;
  to: string;
  poster?: string;
  tags: string[];
}

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'random-packing',
    kind: 'case',
    status: 'runnable',
    title: 'Random packing',
    title_zh: '随机堆积',
    summary: 'Rain-fall packing of irregular particles using STL templates.',
    summary_zh: '用 STL 模板降雨式堆积不规则颗粒。',
    to: '/docs/showcase/cases/random-packing/',
    poster: '/img/showcase/random-packing.webp',
    tags: ['DEM', 'Packing'],
  },
  {
    id: 'blade-mixing',
    kind: 'case',
    status: 'runnable',
    title: 'Blade mixing',
    title_zh: '叶片混合',
    summary:
      'Rotating blade mixer with STL-imported walls and blade geometry.',
    summary_zh: '带 STL 导入壁面与叶片几何的旋转叶片混合器。',
    to: '/docs/showcase/cases/blade-mixing/',
    tags: ['DEM', 'Mixing'],
  },
  {
    id: 'granular-mixing',
    kind: 'case',
    status: 'forthcoming',
    title: 'Granular mixing',
    title_zh: '颗粒混合',
    summary: 'Mixing and segregation in a rotating drum (script forthcoming).',
    summary_zh: '转鼓中的混合与离析（脚本待补）。',
    to: '/docs/showcase/cases/granular-mixing/',
    poster: '/img/showcase/granular-mixing.webp',
    tags: ['DEM', 'Mixing'],
  },
  {
    id: 'triaxial-compression',
    kind: 'case',
    status: 'forthcoming',
    title: 'Triaxial compression',
    title_zh: '三轴压缩',
    summary:
      'Conventional triaxial test on irregular particles (script forthcoming).',
    summary_zh: '不规则颗粒的常规三轴压缩试验（脚本待补）。',
    to: '/docs/showcase/cases/triaxial-compression/',
    tags: ['DEM', 'Geotechnical'],
  },
  {
    id: 'angle-of-repose',
    kind: 'case',
    status: 'forthcoming',
    title: 'Angle of repose',
    title_zh: '休止角',
    summary:
      'Rain deposition and slope-angle measurement for a granular pile (script forthcoming).',
    summary_zh: '颗粒堆的降雨沉积与坡角测量（脚本待补）。',
    to: '/docs/showcase/cases/angle-of-repose/',
    tags: ['DEM', 'Geotechnical'],
  },
  {
    id: 'granular-mixing-spheres',
    kind: 'animation',
    status: 'available',
    title: 'Granular mixing of spheres',
    title_zh: '球体颗粒混合',
    to: '/docs/showcase/gallery/animations/',
    poster:
      '/img/showcase/gallery/granular-mixing-spheres.webp',
    tags: ['DEM', 'Mixing'],
  },
  {
    id: 'mixed-shape-packing',
    kind: 'animation',
    status: 'available',
    title: 'Random packing of mixed particle types',
    title_zh: '混合形状随机堆积',
    to: '/docs/showcase/gallery/animations/',
    poster:
      '/img/showcase/gallery/mixed-shape-packing.webp',
    tags: ['DEM', 'Packing'],
  },
  {
    id: 'nut-bolt-sliding',
    kind: 'animation',
    status: 'available',
    title: 'Nut sliding on bolt',
    title_zh: '螺母在螺栓上滑动',
    to: '/docs/showcase/gallery/animations/',
    poster:
      '/img/showcase/gallery/nut-bolt-sliding.webp',
    tags: ['DEM', 'Contact'],
  },
  {
    id: 'deformable-particle-packing',
    kind: 'animation',
    status: 'available',
    title: 'Packing and compression of deformable particles',
    title_zh: '可变形颗粒的堆积与压缩',
    to: '/docs/showcase/gallery/animations/',
    poster:
      '/img/showcase/gallery/deformable-particle-packing.webp',
    tags: ['DEM', 'FEM'],
  },
  {
    id: 'triaxial-spherical-harmonics',
    kind: 'animation',
    status: 'available',
    title: 'Triaxial compression of irregular particles',
    title_zh: '不规则颗粒三轴压缩',
    to: '/docs/showcase/gallery/animations/',
    tags: ['DEM', 'Geotechnical'],
  },
  {
    id: 'neural-network-packing',
    kind: 'animation',
    status: 'available',
    title: 'Random packing with neural-network contacts',
    title_zh: '神经网络接触的随机堆积',
    to: '/docs/showcase/gallery/animations/',
    tags: ['DEM', 'ML'],
  },
  {
    id: 'debris-flow',
    kind: 'animation',
    status: 'available',
    title: 'Debris flow demonstration',
    title_zh: '泥石流演示',
    to: '/docs/showcase/gallery/animations/',
    poster:
      '/img/showcase/gallery/debris-flow.webp',
    tags: ['DEM', 'Geohazards'],
  },
  {
    id: 'dam-break',
    kind: 'animation',
    status: 'available',
    title: 'Dam break and wave impact',
    title_zh: '溃坝与波浪冲击',
    to: '/docs/showcase/gallery/animations/',
    tags: ['CFD–DEM', 'OpenFOAM'],
  },
  {
    id: 'column-collapse',
    kind: 'animation',
    status: 'available',
    title: 'Column collapse',
    title_zh: '颗粒柱坍塌',
    to: '/docs/showcase/gallery/animations/',
    tags: ['DEM', 'Geotechnical'],
  },
  {
    id: 'particle-crushing',
    kind: 'animation',
    status: 'available',
    title: 'Particle crushing (DEM–peridigm)',
    title_zh: '颗粒破碎（DEM–peridigm）',
    to: '/docs/showcase/gallery/animations/',
    poster:
      '/img/showcase/gallery/particle-crushing.webp',
    tags: ['DEM', 'Peridynamics'],
  },
  {
    id: 'membrane-tension-twist',
    kind: 'animation',
    status: 'available',
    title: 'Membrane tension and twisting',
    title_zh: '薄膜拉伸与扭转',
    to: '/docs/showcase/gallery/animations/',
    poster:
      '/img/showcase/gallery/membrane-tension-twist.webp',
    tags: ['FEM', 'Membrane'],
  },
  {
    id: 'snapshots',
    kind: 'snapshot',
    status: 'forthcoming',
    title: 'Snapshots',
    title_zh: '快照',
    summary: 'Curated stills will be collected here.',
    summary_zh: '精选静帧将在这里汇总。',
    to: '/docs/showcase/gallery/snapshots/',
    tags: ['Stills'],
  },
];
