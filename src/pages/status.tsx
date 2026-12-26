import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';

import DataProvenance from '@site/src/components/DataProvenance';
import StatusChip from '@site/src/components/StatusChip';
import statusJson from '@site/src/data/generated/status.json';
import {localized, useUi} from '@site/src/i18n/ui';
import type {ProductStatus, StatusData} from '@site/src/types/generated';
import {formatDate} from '@site/src/utils/formatDate';

const data = statusJson as unknown as StatusData;

function ProductStatusBlock({product}: {product: ProductStatus}): ReactNode {
  const {locale, t} = useUi();
  const caption = `${product.label} ${t.status.caption}`;
  return (
    <section
      className="px-section"
      id={product.id}
      aria-labelledby={`${product.id}-heading`}>
      <div className="px-container">
        <div className="px-section-head">
          <div>
            <h2 className="px-section-title" id={`${product.id}-heading`}>
              {product.label}
              {product.label_zh ? (
                <span className="px-card-zh"> {product.label_zh}</span>
              ) : null}
            </h2>
            <p className="px-section-note">
              {localized(product.summary, product.summary_zh, locale)}
            </p>
          </div>
          <div className="px-card-head">
            <StatusChip status={product.channel} />
            <span className="px-card-meta">v{product.version.display}</span>
          </div>
        </div>

        <div className="px-milestone">
          <span className="px-milestone-label">{t.status.milestone}</span>
          {product.milestone ? (
            <>
              <span className="px-milestone-name">
                {localized(
                  product.milestone.name,
                  product.milestone.name_zh,
                  locale,
                )}
              </span>
              <StatusChip status={product.milestone.status} />
              {product.milestone.target ? (
                <span className="px-milestone-target">
                  {t.status.target} {product.milestone.target}
                </span>
              ) : null}
            </>
          ) : (
            <span className="px-milestone-target">
              {t.status.noMilestone}
            </span>
          )}
        </div>

        {product.platforms.length ? (
          <p className="px-card-meta">
            <span>
              {t.status.platforms}: {product.platforms.join(' · ')}
            </span>
          </p>
        ) : null}

        <div
          className="px-table-wrap"
          role="region"
          aria-label={caption}
          tabIndex={0}>
          <table className="px-table px-status-table">
            <caption className="px-sr-only">{caption}</caption>
            <thead>
              <tr>
                <th scope="col">{t.status.feature}</th>
                <th scope="col">{t.status.statusColumn}</th>
                <th scope="col">{t.status.documentation}</th>
              </tr>
            </thead>
            <tbody>
              {product.features.map((feature) => (
                <tr key={feature.name}>
                  <td>{localized(feature.name, feature.name_zh, locale)}</td>
                  <td>
                    <StatusChip status={feature.status} />
                  </td>
                  <td>
                    {feature.docs ? (
                      <Link
                        to={feature.docs}
                        aria-label={`${t.common.open} · ${localized(feature.name, feature.name_zh, locale)}`}>
                        {t.common.open}
                      </Link>
                    ) : (
                      <span className="px-section-note">
                        {t.common.notDocumented}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {product.known_issues.length ? (
          <>
            <h3 className="px-subheading">{t.status.knownIssues}</h3>
            <ul className="px-issues">
              {product.known_issues.map((issue) => (
                <li key={issue.summary}>
                  {issue.severity ? <StatusChip status={issue.severity} /> : null}{' '}
                  {localized(issue.summary, issue.summary_zh, locale)}
                  {issue.since ? ` (${t.status.since} ${issue.since})` : ''}
                </li>
              ))}
            </ul>
          </>
        ) : null}

        <p className="px-card-meta">
          <span>
            {t.status.lastUpdate} {formatDate(product.updated, locale)}
          </span>
          {product.sync.ok ? null : <span>{t.status.syncFailed}</span>}
        </p>
        <div className="px-card-actions">
          <Link to={product.links.docs}>{t.common.docs}</Link>
          <Link to={product.links.release_notes ?? '/releases/'}>
            {t.common.releaseNotes}
          </Link>
          {product.links.download ? (
            <Link to={product.links.download}>{t.common.download}</Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export default function Status(): ReactNode {
  const {t} = useUi();
  return (
    <Layout title={t.status.title} description={t.status.lead}>
      <main className="px-main">
        <header className="px-hero">
          <div className="px-container">
            <p className="px-eyebrow">{t.status.eyebrow}</p>
            <h1 className="px-title">{t.status.title}</h1>
            <p className="px-lead">{t.status.lead}</p>
            <div className="px-legend" aria-label={t.status.legend}>
              <StatusChip status="planned" />
              <StatusChip status="wip" />
              <StatusChip status="beta" />
              <StatusChip status="stable" />
              <StatusChip status="deprecated" />
            </div>
          </div>
        </header>

        {data.products.map((product) => (
          <ProductStatusBlock key={product.id} product={product} />
        ))}

        <section className="px-section">
          <div className="px-container">
            <DataProvenance generatedAt={data.generated_at} />
            <p className="px-back">
              <Link to="/products/">{t.common.backToProducts}</Link>
              <span aria-hidden> · </span>
              <Link to="/releases/">{t.common.releaseNotes}</Link>
            </p>
          </div>
        </section>
      </main>
    </Layout>
  );
}
