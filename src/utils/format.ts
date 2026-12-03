/*
 * Spanish (Argentina) formatting. Done by hand instead of with Intl because
 * Intl support varies between Hermes, JSC and the web.
 */

const MONTHS = [
  'ene',
  'feb',
  'mar',
  'abr',
  'may',
  'jun',
  'jul',
  'ago',
  'sep',
  'oct',
  'nov',
  'dic',
];

/** 5120 → "5.120" */
export const formatNumber = (value: number) =>
  Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');

/** 1250 → "US$ 1.250" */
export const formatPrice = (usd: number) => `US$ ${formatNumber(usd)}`;

/** 4.9 → "4,9" */
export const formatRating = (value: number) =>
  value.toFixed(1).replace('.', ',');

/** "2026-11-18" → "18 nov 2026" */
export const formatDate = (isoDate: string) => {
  const [year, month, day] = isoDate.split('-').map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
};

/** "Sofía Martínez" → "SM" */
export const initials = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
