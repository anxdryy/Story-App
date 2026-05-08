// =============================================
// app-root.js — Lit Component 7: App Shell
// Shadow DOM: DINONAKTIFKAN
// Root component: render navbar, router outlet, footer
// =============================================
import { LitElement, html } from 'lit';
import { initRouter, registerRoute, navigateTo } from '../utils/router.js';
import { initLocale } from '../utils/i18n.js';
import './app-navbar.js';
import './stories-list.js';
import './add-story-form.js';
import './about-page.js';

export class AppRoot extends LitElement {

  createRenderRoot() {
    return this;
  }

  static get properties() {
    return {
      currentPage: { type: String },
    };
  }

  constructor() {
    super();
    this.currentPage = 'home';
  }

  firstUpdated() {
    // Initialize locale from localStorage
    initLocale();

    // Register routes
    registerRoute('#/', () => { this.currentPage = 'home'; });
    registerRoute('#/add', () => { this.currentPage = 'add'; });
    registerRoute('#/about', () => { this.currentPage = 'about'; });

    // Start router
    initRouter();
  }

  _renderPage() {
    switch (this.currentPage) {
      case 'home':  return html`<stories-list></stories-list>`;
      case 'add':   return html`<add-story-form></add-story-form>`;
      case 'about': return html`<about-page></about-page>`;
      default:      return html`<stories-list></stories-list>`;
    }
  }

  render() {
    return html`
      <!-- Navbar (Lit Component 1) -->
      <app-navbar></app-navbar>

      <!-- Router Outlet -->
      <main id="main-content" role="main">
        ${this._renderPage()}
      </main>

      <!-- Footer -->
      <footer class="app-footer">
        <div class="container">
          <div class="app-footer__brand">StoryNest</div>
          <p>Dibuat dengan sebagai submission proyek Dicoding</p>
          <p class="mt-1">
            Built with
            <a href="https://lit.dev" target="_blank">Lit</a> ·
            <a href="https://getbootstrap.com" target="_blank">Bootstrap 5</a> ·
            <a href="https://sass-lang.com" target="_blank">Sass</a>
          </p>
        </div>
      </footer>
    `;
  }
}

customElements.define('app-root', AppRoot);
