/** Format an ISO date or timestamp for display, using UTC to keep builds stable. */

export type DateLocale = 'en' | 'zh';

const DATE_FORMAT: Intl.DateTimeFormatOptions = {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
};

const DATETIME_FORMAT: Intl.DateTimeFormatOptions = {
  ...DATE_FORMAT,
  hour: '2-digit',
  minute: '2-digit',
};

function localeTag(locale: DateLocale): string {
  return locale === 'zh' ? 'zh-CN' : 'en-US';
}

export function formatDate(
  value: string | null | undefined,
  locale: DateLocale = 'en',
): string {
  if (!value) {
    return '—';
  }
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString(localeTag(locale), DATE_FORMAT);
}

export function formatDateTime(
  value: string | null | undefined,
  locale: DateLocale = 'en',
): string {
  if (!value) {
    return '—';
  }
  const date = new Date(value);
  const options: Intl.DateTimeFormatOptions =
    locale === 'zh' ? {...DATETIME_FORMAT, hour12: false} : DATETIME_FORMAT;
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleString(localeTag(locale), options);
}
