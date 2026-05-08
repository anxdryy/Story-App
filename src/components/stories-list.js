// =============================================
// stories-list.js — Lit Component 3: Stories Dashboard
// Shadow DOM: DINONAKTIFKAN (pakai Bootstrap Grid + custom Sass)
// Fetches DATA.json dan render daftar story-card
// =============================================
import { LitElement, html } from 'lit';
import { fetchStories } from '../utils/storiesData.js';
import { t, onLocaleChange } from '../utils/i18n.js';
import './story-card.js';
import './story-modal.js';

export class StoriesList extends LitElement {

  createRenderRoot() {
    return this;
  }

  static get properties() {
    return {
      stories:       { type: Array },
      loading:       { type: Boolean },
      error:         { type: String },
      selectedStory: { type: Object },
    };
  }

  constructor() {
    super();
    this.stories       = [];
    this.loading       = true;
    this.error         = null;
    this.selectedStory = null;
    this._unsubLocale  = onLocaleChange(() => this.requestUpdate());
  }

  connectedCallback() {
    super.connectedCallback();
    this._loadStories();
    // Listen for story-read-more events from story-card
    this.addEventListener('story-read-more', this._onStoryReadMore.bind(this));
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._unsubLocale?.();
    this.removeEventListener('story-read-more', this._onStoryReadMore.bind(this));
  }

  async _loadStories() {
    this.loading = true;
    this.error   = null;
    try {
      this.stories = await fetchStories();
    } catch (err) {
      this.error = err.message;
    } finally {
      this.loading = false;
    }
  }

  _onStoryReadMore(e) {
    this.selectedStory = e.detail;
    // Show Bootstrap modal via JS
    const modalEl = document.getElementById('storyDetailModal');
    if (modalEl && window.bootstrap) {
      const modal = new window.bootstrap.Modal(modalEl);
      modal.show();
    }
  }

  _renderSkeleton() {
    return html`
      <div class="stories-grid">
        ${Array(8).fill(0).map(() => html`
          <div>
            <div class="skeleton" style="height: 200px; border-radius: 24px; margin-bottom: 12px;"></div>
            <div class="skeleton" style="height: 16px; border-radius: 8px; margin-bottom: 8px;"></div>
            <div class="skeleton" style="height: 16px; border-radius: 8px; width: 60%;"></div>
          </div>
        `)}
      </div>
    `;
  }

  _renderError() {
    return html`
      <div class="alert alert-danger" role="alert">
        <i class="bi bi-exclamation-triangle me-2"></i>
        ${this.error || 'Gagal memuat cerita'}
        <button class="btn btn-sm btn-outline-danger ms-3" @click="${this._loadStories}">
          Coba Lagi
        </button>
      </div>
    `;
  }

  _renderEmpty() {
    return html`
      <div class="empty-state">
        <i class="bi bi-journal-x"></i>
        <p>${t('dashboard.empty')}</p>
        <a href="#/add" class="btn btn-primary">
          <i class="bi bi-plus-lg me-2"></i>${t('nav.addStory')}
        </a>
      </div>
    `;
  }

  render() {
    return html`
      <!-- ---- Dashboard Hero Section ---- -->
      <section class="section" style="background: linear-gradient(135deg, #1a1a2e 0%, #0f3460 100%); color: white; padding: 3rem 0 4rem;">
        <div class="container">
          <div class="row align-items-center">
            <div class="col-lg-8">
              <p style="text-transform:uppercase;letter-spacing:.15em;font-size:.75rem;font-weight:700;color:rgba(255,255,255,.6);margin-bottom:.75rem;">
                StoryNest
              </p>
              <h1 style="font-family:'Playfair Display',serif;font-size:3rem;font-weight:800;margin-bottom:1rem;line-height:1.1;">
                ${t('dashboard.title')}
              </h1>
              <p style="font-size:1.125rem;color:rgba(255,255,255,.7);margin-bottom:1.5rem;">
                ${t('dashboard.subtitle')}
              </p>
              <span class="badge bg-primary" style="font-size:.875rem;padding:.5rem 1rem;">
                <i class="bi bi-collection me-1"></i>
                ${this.stories.length} ${t('dashboard.stories')}
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- ---- Stories Grid Section ---- -->
      <section class="section">
        <div class="container">

          ${this.loading  ? this._renderSkeleton() : ''}
          ${this.error    ? this._renderError()    : ''}
          ${!this.loading && !this.error && this.stories.length === 0
            ? this._renderEmpty() : ''}

          ${!this.loading && !this.error && this.stories.length > 0 ? html`
            <!-- Bootstrap Grid (Kriteria 5: Grid System) -->
            <div class="row g-4">
              ${this.stories.map((story, index) => html`
                <div class="col-12 col-sm-6 col-lg-4 col-xl-3">
                  <story-card
                    .story="${story}"
                    .index="${index}">
                  </story-card>
                </div>
              `)}
            </div>
          ` : ''}
        </div>
      </section>

      <!-- Story Detail Modal (Bootstrap Component) -->
      <story-modal .story="${this.selectedStory}"></story-modal>
    `;
  }
}

customElements.define('stories-list', StoriesList);
