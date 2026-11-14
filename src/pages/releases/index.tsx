import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';

import DataProvenance from '@site/src/components/DataProvenance';
import releasesJson from '@site/src/data/generated/releases.json';
import statusJson from '@site/src/data/generated/status.json';
import {useUi} from '@site/src/i18n/ui';
import type {
  ReleaseSection,
  ReleasesData,
  StatusData,
} from '@site/src/types/generated';
import {formatDate} from '@site/src/utils/formatDate';

const releases = releasesJson as unknown as ReleasesData;
const status = statusJson as unknown as StatusData;
const order = new Map(status.products.map((item) => [item.id, item.order]));

function ReleaseGroups({sections}: {sections: ReleaseSection}): ReactNode {
  const {t} = useUi();
  const groups: Array<[string, string[] | undefined]> = [
    [t.releases.features, sections.features],
    [t.releases.fixes, sections.fixes],
    [t.releases.performance, sections.performance],
  ];
  const visible = groups.filter(([, items]) => items && items.length > 0);
  if (!visible.length) {
    return null;
  }
  return (
    <div className="px-release-sections">
      {visible.map(([label, items]) => (
        <div className="px-release-group" key={label}>
          <h4>{label}</h4>
          <ul>
            {items?.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function Releases(): ReactNode {
  const {locale, t} = useUi();
  const entries = Object.entries(releases.products).sort((left, right) => {
    return (order.get(left[0]) ?? 99) - (order.get(right[0]) ?? 99);
  });

  return (
    <Layout title={t.releases.title} description={t.releases.lead}>
      <main className="px-main">
        <header className="px-hero">
          <div className="px-container">
            <p className="px-eyebrow">{t.releases.eyebrow}</p>
            <h1 className="px-title">{t.releases.title}</h1>
            <p className="px-lead">{t.releases.lead}</p>
            {locale === 'zh' ? (
              <p className="px-section-note">{t.releases.englishNote}</p>
            ) : null}
          </div>
        </header>

        {entries.map(([id, product]) => (
          <section
            className="px-section"
            id={id}
            key={id}
            aria-labelledby={`${id}-heading`}>
            <div className="px-container">
              <div className="px-section-head">
                <h2 className="px-section-title" id={`${id}-heading`}>
                  {product.label}
                </h2>
                <span className="px-section-note">
                  {product.mode === 'curated'
                    ? t.releases.curated
                    : t.releases.generated}
                </span>
              </div>

              {product.releases.length ? (
                product.releases.map((release) => (
                  <article
                    className="px-release"
                    key={`${id}-${release.version}`}>
                    <div className="px-release-head">
                      <h3 className="px-release-version">
                        v{release.version}
                      </h3>
                      {release.date ? (
                        <span className="px-release-date">
                          {formatDate(release.date, locale)}
                        </span>
                      ) : null}
                    </div>
                    <ReleaseGroups
                      sections={
                        locale === 'zh' && release.sections_zh
                          ? release.sections_zh
                          : release.sections
                      }
                    />
                  </article>
                ))
              ) : (
                <p className="px-empty">{t.releases.empty}</p>
              )}

              {product.in_progress ? (
                <article className="px-release">
                  <div className="px-release-head">
                    <h3 className="px-release-version">
                      {t.releases.inProgress}
                    </h3>
                    <span className="px-release-date">
                      {t.releases.unreleased}
                    </span>
                  </div>
                  <ReleaseGroups sections={product.in_progress} />
                </article>
              ) : null}
            </div>
          </section>
        ))}

        <section className="px-section">
          <div className="px-container">
            <DataProvenance generatedAt={releases.generated_at} />
            <p className="px-back">
              <Link to="/status/">{t.common.developmentStatus}</Link>
              <span aria-hidden> · </span>
              <Link to="/products/">{t.common.products}</Link>
            </p>
          </div>
        </section>
      </main>
    </Layout>
  );
}
