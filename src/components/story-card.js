// =============================================
// story-card.js — Lit Component 2: Story Card
// Shadow DOM: DIAKTIFKAN (Saran 2: min 2 dengan shadow DOM)
// Menampilkan card satu story dari DATA.json
// =============================================
import { LitElement, html, css } from 'lit';
import { formatShortDate, formatRelativeDate } from '../utils/dateFormatter.js';
import { getInitials } from '../utils/storiesData.js';
import { t, onLocaleChange } from '../utils/i18n.js';

export class StoryCard extends LitElement {

  // ---- Shadow DOM AKTIF dengan Scoped CSS ----
  static get styles() {
    return css`
      :host {
        display: block;
        opacity: 0;
        animation: fadeInUp 0.5s ease forwards;
      }

      @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(24px); }
        to   { opacity: 1; transform: translateY(0); }
      }

      .card {
        background: #ffffff;
        border-radius: 24px;
        box-shadow: 0 8px 32px rgba(26,26,46,0.08);
        overflow: hidden;
        cursor: pointer;
        transition: transform 0.25s ease, box-shadow 0.25s ease;
        height: 100%;
        display: flex;
        flex-direction: column;
      }

      .card:hover {
        transform: translateY(-4px);
        box-shadow: 0 12px 40px rgba(26,26,46,0.15);
      }

      /* Image */
      .card__img-wrapper {
        position: relative;
        padding-top: 62%;
        overflow: hidden;
        background: #1a1a2e;
        flex-shrink: 0;
      }

      .card__img-wrapper img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.4s ease;
      }

      .card:hover .card__img-wrapper img {
        transform: scale(1.05);
      }

      .card__img-wrapper::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        height: 60%;
        background: linear-gradient(transparent, rgba(26,26,46,0.55));
        pointer-events: none;
      }

      /* Avatar */
      .card__avatar {
        position: absolute;
        bottom: -20px;
        right: 16px;
        width: 44px;
        height: 44px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 2px 8px rgba(0,0,0,0.15);
        z-index: 1;
        background: linear-gradient(135deg, #1a1a2e, #0f3460);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: 700;
        font-size: 0.875rem;
        font-family: 'Playfair Display', Georgia, serif;
        text-transform: uppercase;
      }

      /* Badge */
      .card__badge {
        position: absolute;
        top: 12px;
        left: 12px;
        padding: 4px 10px;
        background: #e94560;
        color: white;
        border-radius: 9999px;
        font-size: 0.7rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        z-index: 1;
      }

      /* Body */
      .card__body {
        padding: 28px 16px 16px;
        flex: 1;
        display: flex;
        flex-direction: column;
      }

      .card__meta {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 8px;
      }

      .card__author {
        font-weight: 600;
        font-size: 0.875rem;
        color: #1a1a2e;
      }

      .card__date {
        font-size: 0.75rem;
        color: #adb5bd;
        display: flex;
        align-items: center;
        gap: 4px;
      }

      .card__date-icon {
        color: #e94560;
        font-size: 0.75rem;
      }

      .card__description {
        font-size: 0.875rem;
        color: #6c757d;
        line-height: 1.65;
        flex: 1;
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
        margin-bottom: 16px;
      }

      /* Footer */
      .card__footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-top: 12px;
        border-top: 1px solid #e9ecef;
      }

      .card__relative-date {
        font-size: 0.75rem;
        color: #adb5bd;
      }

      .card__read-btn {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        font-size: 0.8125rem;
        font-weight: 600;
        color: #e94560;
        background: none;
        border: none;
        padding: 0;
        cursor: pointer;
        font-family: 'DM Sans', sans-serif;
        transition: gap 0.15s ease;
      }

      .card__read-btn:hover {
        gap: 8px;
      }
    `;
  }

  static get properties() {
    return {
      story: { type: Object },
      index: { type: Number },
    };
  }

  constructor() {
    super();
    this.story = null;
    this.index = 0;
    this._unsubLocale = onLocaleChange(() => this.requestUpdate());
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._unsubLocale?.();
  }

  updated(changed) {
    if (changed.has('index')) {
      this.style.animationDelay = `${this.index * 0.07}s`;
    }
  }

  _handleReadMore() {
    // Dispatch custom event ke parent
    this.dispatchEvent(new CustomEvent('story-read-more', {
      detail: this.story,
      bubbles: true,
      composed: true,
    }));
  }

  render() {
    if (!this.story) return html``;

    const { name, description, photoUrl, createdAt } = this.story;
    const initials = getInitials(name);
    const shortDate = formatShortDate(createdAt);
    const relDate   = formatRelativeDate(createdAt);

    return html`
      <article class="card" @click="${this._handleReadMore}">
        <div class="card__img-wrapper">
          <img
            src="${photoUrl}"
            alt="Foto cerita oleh ${name}"
            loading="lazy"
            onerror="this.src='https://via.placeholder.com/400x250/1a1a2e/ffffff?text=Story'"
          />
          <div class="card__badge">Story</div>
          <div class="card__avatar" title="${name}">${initials}</div>
        </div>

        <div class="card__body">
          <div class="card__meta">
            <span class="card__author">${name}</span>
            <span class="card__date">
              <span class="card__date-icon">📅</span>
              ${shortDate}
            </span>
          </div>

          <p class="card__description">${description}</p>

          <div class="card__footer">
            <span class="card__relative-date">${relDate}</span>
            <button class="card__read-btn" type="button">
              ${t('dashboard.readMore')} →
            </button>
          </div>
        </div>
      </article>
    `;
  }
}

customElements.define('story-card', StoryCard);
