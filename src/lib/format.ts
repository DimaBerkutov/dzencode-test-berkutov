function parseDate(value: string): Date {
  return new Date(value.replace(' ', 'T'));
}

function padNumber(value: number): string {
  return String(value).padStart(2, '0');
}

export function formatShortDate(value: string): string {
  const date = parseDate(value);
  return `${padNumber(date.getDate())} / ${padNumber(date.getMonth() + 1)}`;
}

export function formatLongDate(value: string, locale: string): string {
  const date = parseDate(value);
  const month = new Intl.DateTimeFormat(locale, { month: 'short' }).format(date);
  return `${padNumber(date.getDate())} / ${month} / ${date.getFullYear()}`;
}

export function formatNumericDate(value: string): string {
  const date = parseDate(value);
  return `${padNumber(date.getDate())} / ${padNumber(date.getMonth() + 1)} / ${date.getFullYear()}`;
}

export function formatAmount(value: number, locale: string): string {
  return new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(value);
}

export function toDateString(date: Date): string {
  return `${date.getFullYear()}-${padNumber(date.getMonth() + 1)}-${padNumber(date.getDate())}`;
}

export function toDateTimeString(date: Date): string {
  const time = [date.getHours(), date.getMinutes(), date.getSeconds()].map(padNumber).join(':');
  return `${toDateString(date)} ${time}`;
}
