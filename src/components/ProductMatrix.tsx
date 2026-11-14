import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';

import {localized, useUi} from '@site/src/i18n/ui';
import StatusChip from '@site/src/components/StatusChip';
import type {ProductStatus} from '@site/src/types/generated';
import {formatDate} from '@site/src/utils/formatDate';

export default function ProductMatrix({
  products,
  showSummary = true,
}: {
  products: ProductStatus[];
  showSummary?: boolean;
}): ReactNode {
  const {locale, t} = useUi();
  return (
    <div className="px-grid">
      {products.map((product) => (
        <article key={product.id} className="px-card">
          <div className="px-card-head">
            <h3 className="px-card-title">
              <Link to={product.links.docs}>{product.label}</Link>
            </h3>
            {product.label_zh ? (
              <span className="px-card-zh">{product.label_zh}</span>
            ) : null}
            <StatusChip status={product.channel} />
          </div>
          {showSummary ? (
            <p className="px-card-summary">
              {localized(product.summary, product.summary_zh, locale)}
            </p>
          ) : null}
          <p className="px-card-meta">
            <span>v{product.version.display}</span>
            {product.version.date ? (
              <span>
                {t.common.released}{' '}
                {formatDate(product.version.date, locale)}
              </span>
            ) : null}
            <span>
              {t.common.updated} {formatDate(product.updated, locale)}
            </span>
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
        </article>
      ))}
    </div>
  );
}
