// =============================================
// index.js — Main Entry Point
// =============================================

// 1. Import Bootstrap JS (CSS di-handle via Sass main.scss)
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// 2. Import Custom Sass Styles (sudah include Bootstrap Sass di dalamnya)
import './styles/main.scss';

// 3. Import App Root Lit Component (menarik semua komponen lainnya)
import './components/app-root.js';

// 4. Expose Bootstrap globally untuk digunakan di Lit components
import * as bootstrap from 'bootstrap';
window.bootstrap = bootstrap;

// 5. Register service worker (opsional, untuk PWA)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // Uncomment jika ingin PWA:
    // navigator.serviceWorker.register('/sw.js');
  });
}

console.log('%c StoryNest ✨ ', 'background:#e94560;color:white;padding:4px 8px;border-radius:4px;font-weight:700;');
