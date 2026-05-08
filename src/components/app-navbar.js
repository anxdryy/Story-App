// =============================================
// app-navbar.js — Lit Component 1: Navigation Bar
// Shadow DOM: DINONAKTIFKAN (bergantung pada Bootstrap + custom Sass)
// Fitur: Offcanvas mobile, language switcher, nav links
// =============================================
import { LitElement, html } from 'lit';
import { t, getLocale, setLocale, onLocaleChange, LOCALES } from '../utils/i18n.js';
import { navigateTo, getCurrentRoute } from '../utils/router.js';

export class AppNavbar extends LitElement {

  // ---- Nonaktifkan Shadow DOM ----
  createRenderRoot() {
    return this; // render ke light DOM agar Bootstrap & Sass bekerja
  }

  static get properties() {
    return {
      currentRoute: { type: String },
      currentLocale: { type: String },
      scrolled: { type: Boolean },
    };
  }

  constructor() {
    super();
    this.currentRoute  = getCurrentRoute();
    this.currentLocale = getLocale();
    this.scrolled      = false;

    // Listen for locale changes
    this._unsubLocale = onLocaleChange((locale) => {
      this.currentLocale = locale;
    });

    // Listen for route changes
    this._onHashChange = () => {
      this.currentRoute = getCurrentRoute();
    };
  }

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('hashchange', this._onHashChange);
    window.addEventListener('scroll', this._onScroll.bind(this));
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._unsubLocale?.();
    window.removeEventListener('hashchange', this._onHashChange);
    window.removeEventListener('scroll', this._onScroll.bind(this));
  }

  _onScroll() {
    this.scrolled = window.scrollY > 20;
  }

  _isActive(route) {
    return this.currentRoute === route ? 'active' : '';
  }

  _toggleLocale() {
    const next = this.currentLocale === LOCALES.ID ? LOCALES.EN : LOCALES.ID;
    setLocale(next);
  }

  _navigate(e, route) {
    e.preventDefault();
    navigateTo(route);
    // Close offcanvas if open
    const offcanvasEl = document.getElementById('storyOffcanvas');
    if (offcanvasEl) {
      const bsOffcanvas = window.bootstrap?.Offcanvas?.getInstance(offcanvasEl);
      bsOffcanvas?.hide();
    }
  }

  render() {
    return html`
      <!-- ============ DESKTOP NAVBAR ============ -->
      <nav class="navbar navbar-expand-lg app-navbar ${this.scrolled ? 'scrolled' : ''}">
        <div class="container">

          <!-- Brand -->
          <a class="app-navbar__brand" href="#/" @click="${(e) => this._navigate(e, '#/')}">
            <div class="app-navbar__brand-icon">
              <i class="bi bi-book-half"></i>
            </div>
            ${t('app.name')}
          </a>

          <!-- Desktop Nav Links -->
          <ul class="app-navbar__links d-none d-lg-flex ms-4">
            <li>
              <a href="#/" data-route="#/"
                class="${this._isActive('#/')}"
                @click="${(e) => this._navigate(e, '#/')}">
                <i class="bi bi-house"></i>${t('nav.home')}
              </a>
            </li>
            <li>
              <a href="#/add" data-route="#/add"
                class="${this._isActive('#/add')}"
                @click="${(e) => this._navigate(e, '#/add')}">
                <i class="bi bi-plus-circle"></i>${t('nav.add')}
              </a>
            </li>
            <li>
              <a href="#/about" data-route="#/about"
                class="${this._isActive('#/about')}"
                @click="${(e) => this._navigate(e, '#/about')}">
                <i class="bi bi-person-circle"></i>${t('nav.about')}
              </a>
            </li>
          </ul>

          <!-- Spacer -->
          <div class="ms-auto app-navbar__actions">
            <!-- Language Toggle -->
            <button class="app-navbar__lang d-none d-lg-flex" @click="${this._toggleLocale}">
              <i class="bi bi-translate"></i>
              ${this.currentLocale === LOCALES.ID ? 'EN' : 'ID'}
            </button>

            <!-- Add Story CTA (desktop) -->
            <a class="app-navbar__cta d-none d-lg-flex"
              href="#/add" @click="${(e) => this._navigate(e, '#/add')}">
              <i class="bi bi-plus-lg"></i>
              ${t('nav.addStory')}
            </a>

            <!-- Hamburger (mobile) -->
            <button class="navbar-toggler border-0 d-lg-none"
              type="button"
              data-bs-toggle="offcanvas"
              data-bs-target="#storyOffcanvas"
              aria-controls="storyOffcanvas">
              <span class="navbar-toggler-icon"></span>
            </button>
          </div>
        </div>
      </nav>

      <!-- ============ MOBILE OFFCANVAS ============ -->
      <div class="offcanvas offcanvas-end" tabindex="-1"
        id="storyOffcanvas" aria-labelledby="storyOffcanvasLabel">

        <div class="offcanvas-header">
          <h5 class="offcanvas-title" id="storyOffcanvasLabel">
            <i class="bi bi-book-half me-2"></i>${t('app.name')}
          </h5>
          <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>

        <div class="offcanvas-body">
          <nav class="d-flex flex-column gap-1">
            <a href="#/" class="nav-link ${this._isActive('#/')}"
              data-route="#/" @click="${(e) => this._navigate(e, '#/')}">
              <span><i class="bi bi-house me-2"></i>${t('nav.home')}</span>
              <i class="bi bi-chevron-right"></i>
            </a>
            <a href="#/add" class="nav-link ${this._isActive('#/add')}"
              data-route="#/add" @click="${(e) => this._navigate(e, '#/add')}">
              <span><i class="bi bi-plus-circle me-2"></i>${t('nav.add')}</span>
              <i class="bi bi-chevron-right"></i>
            </a>
            <a href="#/about" class="nav-link ${this._isActive('#/about')}"
              data-route="#/about" @click="${(e) => this._navigate(e, '#/about')}">
              <span><i class="bi bi-person-circle me-2"></i>${t('nav.about')}</span>
              <i class="bi bi-chevron-right"></i>
            </a>

            <hr />

            <!-- Language Toggle Mobile -->
            <button class="nav-link text-start" @click="${this._toggleLocale}">
              <span><i class="bi bi-translate me-2"></i>
                ${this.currentLocale === LOCALES.ID ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'}
              </span>
              <i class="bi bi-chevron-right"></i>
            </button>
          </nav>

          <div class="mt-4">
            <a href="#/add" class="btn btn-primary w-100"
              @click="${(e) => this._navigate(e, '#/add')}">
              <i class="bi bi-plus-lg me-2"></i>${t('nav.addStory')}
            </a>
          </div>
        </div>
      </div>
    `;
  }
}

customElements.define('app-navbar', AppNavbar);
