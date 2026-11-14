import {useMemo, useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';

import {SHOWCASE_ITEMS, type ShowcaseKind} from '@site/src/data/showcase';
import {localized, useUi} from '@site/src/i18n/ui';

type Filter = 'all' | ShowcaseKind;

function ShowcaseMedia({src}: {src: string}): ReactNode {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return null;
  }
  return (
    <div className="showcase-media">
      <img
        src={src}
        alt=""
        width={640}
        height={360}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

export default function ShowcaseGrid(): ReactNode {
  const {locale, t} = useUi();
  const {withBaseUrl} = useBaseUrlUtils();
  const [filter, setFilter] = useState<Filter>('all');

  const filters: Array<{id: Filter; label: string}> = [
    {id: 'all', label: t.showcase.all},
    {id: 'case', label: t.showcase.cases},
    {id: 'animation', label: t.showcase.animations},
    {id: 'snapshot', label: t.showcase.snapshots},
  ];

  const items = useMemo(
    () =>
      SHOWCASE_ITEMS.filter(
        (item) => filter === 'all' || item.kind === filter,
      ),
    [filter],
  );

  function kindLabel(kind: ShowcaseKind): string {
    if (kind === 'case') {
      return t.showcase.caseLabel;
    }
    if (kind === 'animation') {
      return t.showcase.animationLabel;
    }
    return t.showcase.snapshotLabel;
  }

  function kindClass(
    kind: ShowcaseKind,
    status: 'runnable' | 'forthcoming' | 'available',
  ): string {
    if (kind === 'case') {
      return status === 'forthcoming' ? 'px-chip--wip' : 'px-chip--stable';
    }
    if (kind === 'animation') {
      return 'px-chip--beta';
    }
    return 'px-chip--planned';
  }

  function actionLabel(kind: ShowcaseKind): string {
    if (kind === 'case') {
      return t.showcase.openCase;
    }
    if (kind === 'animation') {
      return t.showcase.watch;
    }
    return t.showcase.browse;
  }

  return (
    <>
      <p className="showcase-lead">{t.showcase.lead}</p>
      <h2 id="browse" className="showcase-heading">
        {t.showcase.browseHeading}
      </h2>
      <div
        className="showcase-filters"
        role="group"
        aria-label={t.showcase.filterLabel}>
        {filters.map((entry) => (
          <button
            key={entry.id}
            type="button"
            className="showcase-filter"
            aria-pressed={filter === entry.id}
            onClick={() => setFilter(entry.id)}>
            {entry.label}
          </button>
        ))}
      </div>
      <p className="px-sr-only" aria-live="polite">
        {items.length} {t.showcase.items}
      </p>

      {items.length ? (
        <div className="showcase-grid">
          {items.map((item) => {
            const poster = item.poster
              ? item.poster.startsWith('http')
                ? item.poster
                : withBaseUrl(item.poster)
              : null;
            const isForthcoming = item.status === 'forthcoming';
            const badgeLabel =
              item.kind === 'case' && isForthcoming
                ? t.showcase.forthcomingLabel
                : kindLabel(item.kind);
            return (
              <article className="showcase-card" key={item.id}>
                {poster ? <ShowcaseMedia src={poster} /> : null}
                <div className="showcase-body">
                  <div className="showcase-badges">
                    <span
                      className={`px-chip ${kindClass(item.kind, item.status)}`}>
                      {badgeLabel}
                    </span>
                  </div>
                  <h3 className="showcase-title">
                    {localized(item.title, item.title_zh, locale)}
                  </h3>
                  {item.summary ? (
                    <p className="showcase-summary">
                      {localized(item.summary, item.summary_zh, locale)}
                    </p>
                  ) : null}
                  <div className="showcase-tags">
                    {item.tags.map((tag) => (
                      <span className="showcase-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="showcase-actions">
                    <Link to={item.to}>{actionLabel(item.kind)}</Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <p className="px-empty">{t.showcase.empty}</p>
      )}
    </>
  );
}
