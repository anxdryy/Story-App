// =============================================
// router.js — Simple Hash-based SPA Router
// =============================================

const routes = {};
let _currentRoute = null;

/**
 * Register a route handler
 * @param {string} path - e.g. '#/', '#/add', '#/about'
 * @param {Function} handler - callback(params)
 */
export function registerRoute(path, handler) {
  routes[path] = handler;
}

/**
 * Navigate to a route programmatically
 * @param {string} path
 */
export function navigateTo(path) {
  window.location.hash = path;
}

/**
 * Get current active route hash
 * @returns {string}
 */
export function getCurrentRoute() {
  return window.location.hash || '#/';
}

/**
 * Initialize router — listens for hash changes
 */
export function initRouter() {
  function handleRouteChange() {
    const hash = window.location.hash || '#/';
    const handler = routes[hash];

    if (handler) {
      _currentRoute = hash;
      handler();
    } else {
      // Default to home if route not found
      navigateTo('#/');
    }
  }

  window.addEventListener('hashchange', handleRouteChange);
  // Handle initial load
  handleRouteChange();
}

/**
 * Update active state on nav links
 * @param {string} activeHash
 */
export function updateNavActiveState(activeHash) {
  const links = document.querySelectorAll('[data-route]');
  links.forEach(link => {
    const route = link.getAttribute('data-route');
    if (route === activeHash) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}
