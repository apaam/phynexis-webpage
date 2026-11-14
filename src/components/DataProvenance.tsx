import type {ReactNode} from 'react';

import {useUi} from '@site/src/i18n/ui';
import {formatDateTime} from '@site/src/utils/formatDate';

export default function DataProvenance({
  generatedAt,
}: {
  generatedAt: string;
}): ReactNode {
  const {locale, t} = useUi();
  return (
    <p className="px-provenance">
      {t.provenance.prefix} {formatDateTime(generatedAt, locale)} {t.provenance.suffix}
    </p>
  );
}
