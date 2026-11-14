import type {ReactNode} from 'react';

import {useUi} from '@site/src/i18n/ui';

export default function StatusChip({status}: {status: string}): ReactNode {
  const {t} = useUi();
  const labels = t.chips as Record<string, string>;
  return (
    <span className={`px-chip px-chip--${status}`}>
      {labels[status] ?? status}
    </span>
  );
}
