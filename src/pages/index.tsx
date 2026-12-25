import type {ReactNode} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';

import ProductMatrix from '@site/src/components/ProductMatrix';
import statusJson from '@site/src/data/generated/status.json';
import type {StatusData} from '@site/src/types/generated';

import styles from './index.module.css';

const products = (statusJson as unknown as StatusData).products;

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const heroBg = useBaseUrl('/img/hero-bg.jpg');
  const heroBgWebp = useBaseUrl('/img/hero-bg.webp');

  return (
    <Layout
      title={translate({id: 'homepage.hero.eyebrow', message: 'Phynexis'})}
      description={translate({id: 'homepage.description', message: siteConfig.tagline})}>
      <Head>
        <link rel="preload" as="image" href={heroBgWebp} type="image/webp" />
      </Head>
      <main className={styles.main}>
        <header className={styles.hero}>
          <div className={styles.heroBg} aria-hidden>
            <picture>
              <source srcSet={heroBgWebp} type="image/webp" />
              <img
                src={heroBg}
                alt=""
                width={2560}
                height={1536}
                fetchPriority="high"
              />
            </picture>
          </div>
          <div className={styles.container}>
            <div className={styles.heroInner}>
              <p className={styles.heroEyebrow}>
                <Translate id="homepage.hero.eyebrow">Phynexis</Translate>
              </p>
              <h1 className={styles.heroTitle}>
                <Translate id="homepage.hero.title">
                  Particle simulation for granular media and fluid–solid systems
                </Translate>
              </h1>
              <p className={styles.heroLead}>
                <Translate id="homepage.hero.lead">
                  A unified engine for discrete elements, CFD–DEM coupling, and
                  solid mechanics—physics-first, benchmarked against standard
                  validation cases, scaled from laptops to clusters.
                </Translate>
              </p>
              <div className={styles.heroActions}>
                <Link className={styles.btnPrimary} to="/docs/manual/installation/">
                  <Translate id="homepage.hero.install">Install</Translate>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </Link>
                <Link className={styles.btnGhost} to="/docs/manual/">
                  <Translate id="homepage.hero.manual">Manual</Translate>
                </Link>
              </div>
              <p className={styles.heroHint}>
                <Link className={styles.heroHintLink} to="/start/">
                  <Translate id="homepage.hero.start">Start here</Translate>
                </Link>
                <span className={styles.heroHintSep} aria-hidden>
                  ·
                </span>
                <Link className={styles.heroHintLink} to="/docs/python-api/">
                  <Translate id="homepage.hero.pythonApi">Python API</Translate>
                </Link>
                <span className={styles.heroHintSep} aria-hidden>
                  ·
                </span>
                <Link className={styles.heroHintLink} to="/docs/about/">
                  <Translate id="homepage.hero.about">About</Translate>
                </Link>
              </p>
            </div>
          </div>
        </header>

        <section className={styles.paths} aria-labelledby="paths-heading">
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <h2 id="paths-heading" className={styles.sectionTitle}>
                <Translate id="homepage.paths.heading">Explore the docs</Translate>
              </h2>
              <div className={styles.pathMore}>
                <Link to="/docs/showcase/" className={styles.pathChip}>
                  <Translate id="homepage.paths.showcase">
                    Examples &amp; gallery
                  </Translate>
                </Link>
                <Link to="/agents/" className={styles.pathChip}>
                  <Translate id="homepage.paths.agents">For agents</Translate>
                </Link>
              </div>
            </div>
            <div className={styles.pathFeatured}>
              <Link to="/docs/manual/" className={styles.pathTile}>
                <span className={styles.pathIconWrap} aria-hidden>
                  <svg className={styles.pathIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                    <polyline points="14,2 14,8 20,8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                  </svg>
                </span>
                <span className={styles.pathLabel}>
                  <Translate id="homepage.paths.manual.label">Manual</Translate>
                </span>
                <span className={styles.pathDesc}>
                  <Translate id="homepage.paths.manual.desc">Tutorials, theory notes, build tips</Translate>
                </span>
              </Link>
              <Link to="/docs/python-api/" className={styles.pathTile}>
                <span className={styles.pathIconWrap} aria-hidden>
                  <svg className={styles.pathIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                </span>
                <span className={styles.pathLabel}>
                  <Translate id="homepage.paths.pythonApi.label">Python API</Translate>
                </span>
                <span className={styles.pathDesc}>
                  <Translate id="homepage.paths.pythonApi.desc">Modules, classes, and signatures</Translate>
                </span>
              </Link>
              <Link to="/docs/download/" className={styles.pathTile}>
                <span className={styles.pathIconWrap} aria-hidden>
                  <svg className={styles.pathIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                </span>
                <span className={styles.pathLabel}>
                  <Translate id="homepage.paths.download.label">Download</Translate>
                </span>
                <span className={styles.pathDesc}>
                  <Translate id="homepage.paths.download.desc">PDFs and packaged assets</Translate>
                </span>
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.products} aria-labelledby="products-heading">
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <h2 id="products-heading" className={styles.sectionTitle}>
                <Translate id="homepage.products.heading">Product family</Translate>
              </h2>
              <Link className={styles.productsLink} to="/status/">
                <Translate id="homepage.products.status">Development status</Translate>
                <span aria-hidden> →</span>
              </Link>
            </div>
            <ProductMatrix products={products} showSummary={false} />
          </div>
        </section>

        <section className={styles.pillars} aria-labelledby="pillars-heading">
          <div className={styles.container}>
            <h2 id="pillars-heading" className={styles.sectionTitle}>
              <Translate id="homepage.pillars.heading">Capabilities</Translate>
            </h2>
            <p className={styles.sectionSubtitle}>
              <Translate id="homepage.pillars.subtitle">
                DEM contacts, coupled flows, heterogeneous shapes, and parallel execution.
              </Translate>
            </p>
            <ul className={styles.pillarGrid}>
              <li className={styles.pillarCard}>
                <h3 className={styles.pillarTitle}>
                  <Translate id="homepage.pillars.card1.title">Discrete elements</Translate>
                </h3>
                <p className={styles.pillarBody}>
                  <Translate id="homepage.pillars.card1.desc">
                    Robust contact for spheres, meshes, level sets, and learned
                    shape fields—with solvers exercised on real packing and
                    mixing assemblies, not just toy demos.
                  </Translate>
                </p>
              </li>
              <li className={styles.pillarCard}>
                <h3 className={styles.pillarTitle}>
                  <Translate id="homepage.pillars.card2.title">Fluid–particle coupling</Translate>
                </h3>
                <p className={styles.pillarBody}>
                  <Translate id="homepage.pillars.card2.desc">
                    Multiple CFD–DEM formulations for resolved and hybrid regimes,
                    covering the flow regimes that matter in real granular
                    processing.
                  </Translate>
                </p>
              </li>
              <li className={styles.pillarCard}>
                <h3 className={styles.pillarTitle}>
                  <Translate id="homepage.pillars.card3.title">Mechanics &amp; scale-out</Translate>
                </h3>
                <p className={styles.pillarBody}>
                  <Translate id="homepage.pillars.card3.desc">
                    Continuum and multiphysics hooks alongside hybrid OpenMP/MPI
                    runs—the same physics follows the problem from a laptop
                    prototype to real-scale HPC batches.
                  </Translate>
                </p>
              </li>
              <li className={styles.pillarCard}>
                <h3 className={styles.pillarTitle}>
                  <Translate id="homepage.pillars.card4.title">ML where it helps</Translate>
                </h3>
                <p className={styles.pillarBody}>
                  <Translate id="homepage.pillars.card4.desc">
                    Optional GPU-aware workflows (e.g. PyTorch) for surrogate
                    contacts and geometric representations—an assistive layer on
                    top of validated physics, not a substitute for it.
                  </Translate>
                </p>
              </li>
            </ul>
          </div>
        </section>

        <section className={styles.bench} aria-labelledby="bench-heading">
          <div className={styles.container}>
            <h2 id="bench-heading" className={styles.sectionTitle}>
              <Translate id="homepage.bench.heading">Checked against benchmarks</Translate>
            </h2>
            <p className={styles.sectionSubtitle}>
              <Translate id="homepage.bench.subtitle">
                Standard granular cases, runnable from the site and inspectable
                step by step.
              </Translate>
            </p>
            <ul className={styles.benchGrid}>
              <li>
                <Link to="/docs/showcase/cases/random-packing/" className={styles.benchCard}>
                  <span className={styles.benchTag}>
                    <Translate id="homepage.bench.tag.runnable">Runnable case</Translate>
                  </span>
                  <span className={styles.benchTitle}>
                    <Translate id="homepage.bench.card1.title">Random packing</Translate>
                  </span>
                  <p className={styles.benchBody}>
                    <Translate id="homepage.bench.card1.desc">
                      Rain-fall deposition of irregular particles into a dense
                      packing—the basic check for contact and deposition physics.
                    </Translate>
                  </p>
                </Link>
              </li>
              <li>
                <Link to="/docs/showcase/cases/blade-mixing/" className={styles.benchCard}>
                  <span className={styles.benchTag}>
                    <Translate id="homepage.bench.tag.runnable">Runnable case</Translate>
                  </span>
                  <span className={styles.benchTitle}>
                    <Translate id="homepage.bench.card2.title">Blade mixing</Translate>
                  </span>
                  <p className={styles.benchBody}>
                    <Translate id="homepage.bench.card2.desc">
                      A rotating blade mixer with STL-imported geometry—a
                      workflow-scale check against real equipment setups.
                    </Translate>
                  </p>
                </Link>
              </li>
              <li>
                <Link to="/docs/showcase/cases/triaxial-compression/" className={styles.benchCard}>
                  <span className={styles.benchTag}>
                    <Translate id="homepage.bench.tag.planned">Case under development</Translate>
                  </span>
                  <span className={styles.benchTitle}>
                    <Translate id="homepage.bench.card3.title">Triaxial compression</Translate>
                  </span>
                  <p className={styles.benchBody}>
                    <Translate id="homepage.bench.card3.desc">
                      A conventional triaxial test on irregular particles—the
                      standard geotechnical validation path, documented as
                      planned while the script is finalized.
                    </Translate>
                  </p>
                </Link>
              </li>
            </ul>
            <p className={styles.benchMore}>
              <Link to="/docs/showcase/">
                <Translate id="homepage.bench.more">All cases and the animation gallery</Translate>
              </Link>
            </p>
          </div>
        </section>

        <section className={styles.scope} aria-labelledby="scope-heading">
          <div className={styles.container}>
            <h2 id="scope-heading" className={styles.sectionTitle}>
              <Translate id="homepage.scope.heading">What this site is for</Translate>
            </h2>
            <p className={styles.sectionLead}>
              <Translate
                id="homepage.scope.text"
                values={{
                  pythonInterface: <strong className={styles.scopeEm}>Python interface</strong>,
                  aboutLink: <Link to="/docs/about/"><Translate id="homepage.hero.about">About</Translate></Link>,
                }}>
                {
                  'Guides, examples, and reference material for using Phynexis—especially through its {pythonInterface}, which is the main integration path we document here. The high-performance C++ core is distributed under research licensing; see {aboutLink} for contact and acknowledgements.'
                }
              </Translate>
            </p>
          </div>
        </section>

        <section className={styles.outro} aria-labelledby="outro-heading">
          <div className={styles.container}>
            <div className={styles.outroCard}>
              <h2 id="outro-heading" className={styles.outroTitle}>
                <Translate id="homepage.outro.title">APAAM Lab</Translate>
              </h2>
              <p className={styles.outroText}>
                <Translate
                  id="homepage.outro.text"
                  values={{
                    aboutLink: <Link to="/docs/about/"><Translate id="homepage.hero.about">About</Translate></Link>,
                  }}>
                  {'Collaboration, licensing, and acknowledgements: {aboutLink}. Or reach us directly:'}
                </Translate>
              </p>
              <p className={styles.outroMail}>
                <Link href="mailto:laizhengsh@mail.sysu.edu.cn">
                  laizhengsh@mail.sysu.edu.cn
                </Link>
              </p>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
