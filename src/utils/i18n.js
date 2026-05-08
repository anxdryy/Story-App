// =============================================
// i18n.js — Lit Localization (Runtime Mode)
// Kriteria Saran 3: Lit Localization (2 bahasa: ID & EN)
// =============================================

// Bahasa yang tersedia
export const LOCALES = {
  ID: 'id',
  EN: 'en',
};

// String translations
const translations = {
  id: {
    // Navbar
    'nav.home':        'Beranda',
    'nav.add':         'Tambah Cerita',
    'nav.about':       'Tentang',
    'nav.addStory':    'Tambah Cerita',
    'app.name':        'StoryNest',
    'app.tagline':     'Bagikan Momen Indahmu',

    // Dashboard
    'dashboard.title':    'Cerita Terbaru',
    'dashboard.subtitle': 'Jelajahi kisah dari seluruh penjuru dunia',
    'dashboard.loading':  'Memuat cerita...',
    'dashboard.empty':    'Belum ada cerita. Jadilah yang pertama!',
    'dashboard.readMore': 'Baca Selengkapnya',
    'dashboard.stories':  'cerita',
    'dashboard.by':       'oleh',

    // Add Story Form
    'form.title':            'Bagikan Ceritamu',
    'form.subtitle':         'Tulis pengalamanmu dan bagikan ke dunia',
    'form.description':      'Deskripsi',
    'form.description.ph':   'Tuliskan ceritamu di sini...',
    'form.description.help': 'Minimal 20 karakter. Ceritakan pengalamanmu dengan detail.',
    'form.photo':            'Foto',
    'form.photo.hint':       'Klik atau seret foto ke sini',
    'form.photo.types':      'JPG, PNG, GIF hingga 5MB',
    'form.submit':           'Bagikan Cerita',
    'form.success':          'Cerita berhasil dibagikan!',
    'form.error':            'Terjadi kesalahan, coba lagi.',
    'form.required':         'Kolom ini wajib diisi.',
    'form.desc.short':       'Deskripsi terlalu pendek (minimal 20 karakter).',
    'form.photo.required':   'Foto wajib diunggah.',
    'form.submitting':       'Mengunggah...',

    // About
    'about.title':     'Tentang Aplikasi',
    'about.developer': 'Developer',
    'about.tech':      'Teknologi yang Digunakan',

    // General
    'btn.back':   'Kembali',
    'btn.cancel': 'Batal',
    'date.postedOn': 'Diposting',
  },
  en: {
    // Navbar
    'nav.home':        'Home',
    'nav.add':         'Add Story',
    'nav.about':       'About',
    'nav.addStory':    'Add Story',
    'app.name':        'StoryNest',
    'app.tagline':     'Share Your Beautiful Moments',

    // Dashboard
    'dashboard.title':    'Latest Stories',
    'dashboard.subtitle': 'Explore stories from around the world',
    'dashboard.loading':  'Loading stories...',
    'dashboard.empty':    'No stories yet. Be the first!',
    'dashboard.readMore': 'Read More',
    'dashboard.stories':  'stories',
    'dashboard.by':       'by',

    // Add Story Form
    'form.title':            'Share Your Story',
    'form.subtitle':         'Write your experience and share it with the world',
    'form.description':      'Description',
    'form.description.ph':   'Write your story here...',
    'form.description.help': 'Minimum 20 characters. Tell your experience in detail.',
    'form.photo':            'Photo',
    'form.photo.hint':       'Click or drag a photo here',
    'form.photo.types':      'JPG, PNG, GIF up to 5MB',
    'form.submit':           'Share Story',
    'form.success':          'Story shared successfully!',
    'form.error':            'Something went wrong, please try again.',
    'form.required':         'This field is required.',
    'form.desc.short':       'Description is too short (minimum 20 characters).',
    'form.photo.required':   'A photo is required.',
    'form.submitting':       'Uploading...',

    // About
    'about.title':     'About This App',
    'about.developer': 'Developer',
    'about.tech':      'Technologies Used',

    // General
    'btn.back':   'Back',
    'btn.cancel': 'Cancel',
    'date.postedOn': 'Posted',
  },
};

let _currentLocale = LOCALES.ID;
const _listeners = new Set();

/**
 * Translate a key to current locale
 * @param {string} key
 * @returns {string}
 */
export function t(key) {
  const dict = translations[_currentLocale] || translations[LOCALES.ID];
  return dict[key] || key;
}

/**
 * Get current locale
 * @returns {string}
 */
export function getLocale() {
  return _currentLocale;
}

/**
 * Set locale and notify listeners
 * @param {string} locale
 */
export function setLocale(locale) {
  if (!translations[locale]) return;
  _currentLocale = locale;
  localStorage.setItem('story-app-locale', locale);
  _listeners.forEach(cb => cb(locale));
}

/**
 * Listen for locale changes
 * @param {Function} callback
 */
export function onLocaleChange(callback) {
  _listeners.add(callback);
  return () => _listeners.delete(callback);
}

/**
 * Initialize locale from localStorage
 */
export function initLocale() {
  const saved = localStorage.getItem('story-app-locale');
  if (saved && translations[saved]) {
    _currentLocale = saved;
  }
}
