import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';

import DataProvenance from '@site/src/components/DataProvenance';
import ProductMatrix from '@site/src/components/ProductMatrix';
import statusJson from '@site/src/data/generated/status.json';
import {useUi} from '@site/src/i18n/ui';
import type {StatusData} from '@site/src/types/generated';

const data = statusJson as unknown as StatusData;

export default function Products(): ReactNode {
  const {t} = useUi();
  return (
    <Layout title={t.products.title} description={t.products.lead}>
      <main className="px-main">
        <header className="px-hero">
          <div className="px-container">
            <p className="px-eyebrow">{t.products.eyebrow}</p>
            <h1 className="px-title">{t.products.title}</h1>
            <p className="px-lead">{t.products.lead}</p>
          </div>
        </header>

        <section className="px-section" aria-labelledby="products-heading">
          <div className="px-container">
            <h2 id="products-heading" className="px-section-title">
              {t.products.current}
            </h2>
            <ProductMatrix products={data.products} />
            <DataProvenance generatedAt={data.generated_at} />
            <p className="px-back">
              <Link to="/status/">{t.common.developmentStatus}</Link>
              <span aria-hidden> · </span>
              <Link to="/releases/">{t.common.releaseNotes}</Link>
            </p>
          </div>
        </section>
      </main>
    </Layout>
  );
}
