// =============================================
// dateFormatter.js — Utility: Format ISO 8601 dates
// Kriteria Saran 4: Format tanggal pakai JavaScript
// =============================================

/**
 * Format ISO 8601 date ke format yang mudah dibaca manusia
 * @param {string} isoString - tanggal ISO 8601 (e.g. "2022-01-08T06:34:18.598Z")
 * @param {string} locale - locale BCP 47 (default: 'id-ID')
 * @returns {string} tanggal terformat (e.g. "Sabtu, 8 Januari 2022")
 */
export function formatDate(isoString, locale = 'id-ID') {
  if (!isoString) return '—';

  const date = new Date(isoString);
  if (isNaN(date.getTime())) return '—';

  return date.toLocaleDateString(locale, {
    weekday: 'long',
    day:     'numeric',
    month:   'long',
    year:    'numeric',
  });
}

/**
 * Format ke waktu relatif (e.g. "2 hari yang lalu")
 * @param {string} isoString
 * @param {string} locale
 * @returns {string}
 */
export function formatRelativeDate(isoString, locale = 'id-ID') {
  if (!isoString) return '—';

  const date = new Date(isoString);
  const now  = new Date();
  const diffMs = now - date;

  const seconds = Math.floor(diffMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours   = Math.floor(minutes / 60);
  const days    = Math.floor(hours / 24);
  const months  = Math.floor(days / 30);
  const years   = Math.floor(days / 365);

  // Use Intl.RelativeTimeFormat
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });

  if (seconds < 60)    return rtf.format(-seconds, 'second');
  if (minutes < 60)    return rtf.format(-minutes, 'minute');
  if (hours < 24)      return rtf.format(-hours,   'hour');
  if (days < 30)       return rtf.format(-days,    'day');
  if (months < 12)     return rtf.format(-months,  'month');
  return rtf.format(-years, 'year');
}

/**
 * Format singkat untuk card (e.g. "8 Jan 2022")
 * @param {string} isoString
 * @param {string} locale
 * @returns {string}
 */
export function formatShortDate(isoString, locale = 'id-ID') {
  if (!isoString) return '—';

  const date = new Date(isoString);
  if (isNaN(date.getTime())) return '—';

  return date.toLocaleDateString(locale, {
    day:   'numeric',
    month: 'short',
    year:  'numeric',
  });
}
