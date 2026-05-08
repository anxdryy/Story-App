// =============================================
// story-modal.js — Lit Component 4: Story Detail Modal
// Shadow DOM: DIAKTIFKAN (Saran 2: min 2 dengan shadow DOM)
// Menampilkan detail lengkap sebuah story dalam Bootstrap Modal
// =============================================
import { LitElement, html, css } from 'lit';
import { formatDate } from '../utils/dateFormatter.js';
import { getInitials } from '../utils/storiesData.js';

export class StoryModal extends LitElement {

  // ---- Shadow DOM AKTIF ----
  static get styles() {
    return css`
      :host {
        display: contents;
      }

      /* Modal Content */
      .modal-overlay {
        display: none;
        position: fixed;
        inset: 0;
        z-index: 1055;
        background: rgba(0,0,0,0.7);
        backdrop-filter: blur(4px);
        align-items: center;
        justify-content: center;
        padding: 1rem;
        animation: fadeIn 0.25s ease;
      }

      .modal-overlay.open {
        display: flex;
      }

      @keyframes fadeIn {
        from { opacity: 0; }
        to   { opacity: 1; }
      }

      .modal-box {
        background: #fff;
        border-radius: 24px;
        max-width: 680px;
        width: 100%;
        max-height: 90vh;
        overflow-y: auto;
        animation: slideUp 0.3s ease;
        box-shadow: 0 24px 80px rgba(0,0,0,0.3);
      }

      @keyframes slideUp {
        from { opacity: 0; transform: translateY(40px); }
        to   { opacity: 1; transform: translateY(0); }
      }

      .modal-header {
        background: linear-gradient(135deg, #1a1a2e 0%, #0f3460 100%);
        padding: 1.5rem 2rem;
        position: relative;
        color: white;
      }

      .modal-close {
        position: absolute;
        top: 1rem;
        right: 1rem;
        width: 36px;
        height: 36px;
        background: rgba(255,255,255,0.15);
        border: none;
        border-radius: 50%;
        color: white;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background 0.15s;
        font-size: 1rem;
      }

      .modal-close:hover {
        background: rgba(255,255,255,0.25);
      }

      .modal-author {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 0.75rem;
      }

      .modal-avatar {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background: linear-gradient(135deg, #e94560, #ff6b6b);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: 700;
        font-size: 1rem;
        font-family: 'Playfair Display', serif;
        flex-shrink: 0;
      }

      .modal-author-name {
        font-weight: 700;
        font-size: 1.125rem;
        color: white;
      }

      .modal-date {
        font-size: 0.8125rem;
        color: rgba(255,255,255,0.65);
      }

      .modal-img {
        width: 100%;
        max-height: 360px;
        object-fit: cover;
      }

      .modal-body {
        padding: 2rem;
      }

      .modal-description {
        font-size: 1rem;
        color: #4a4a6a;
        line-height: 1.75;
        margin-bottom: 1.5rem;
      }

      .modal-meta {
        display: flex;
        gap: 1rem;
        flex-wrap: wrap;
        padding: 1rem;
        background: #f8f5f0;
        border-radius: 12px;
      }

      .modal-meta-item {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 0.8125rem;
        color: #6c757d;
      }

      .modal-meta-item .icon {
        color: #e94560;
      }
    `;
  }

  static get properties() {
    return {
      story: { type: Object },
      open:  { type: Boolean },
    };
  }

  constructor() {
    super();
    this.story = null;
    this.open  = false;
  }

  // Expose open/close methods so parent can call them
  openModal() {
    this.open = true;
  }

  closeModal() {
    this.open = false;
  }

  _onOverlayClick(e) {
    if (e.target === e.currentTarget) {
      this.closeModal();
    }
  }

  render() {
    if (!this.story) return html``;

    const { name, description, photoUrl, createdAt, lat, lon } = this.story;
    const initials  = getInitials(name);
    const longDate  = formatDate(createdAt);
    const hasCoords = lat != null && lon != null;

    return html`
      <!-- Custom Modal (karena shadow DOM ON, tidak pakai Bootstrap Modal JS) -->
      <div class="modal-overlay ${this.open ? 'open' : ''}"
        @click="${this._onOverlayClick}"
        role="dialog"
        aria-modal="true"
        aria-label="Story detail">

        <div class="modal-box">
          <!-- Header -->
          <div class="modal-header">
            <button class="modal-close" @click="${this.closeModal}" aria-label="Tutup">
              ✕
            </button>
            <div class="modal-author">
              <div class="modal-avatar">${initials}</div>
              <div>
                <div class="modal-author-name">${name}</div>
                <div class="modal-date">${longDate}</div>
              </div>
            </div>
          </div>

          <!-- Photo -->
          <img
            class="modal-img"
            src="${photoUrl}"
            alt="Foto cerita oleh ${name}"
            onerror="this.src='https://via.placeholder.com/680x360/1a1a2e/ffffff?text=Story'"
          />

          <!-- Body -->
          <div class="modal-body">
            <p class="modal-description">${description}</p>

            <!-- Meta info -->
            <div class="modal-meta">
              <div class="modal-meta-item">
                <span class="icon">👤</span>
                <span>${name}</span>
              </div>
              <div class="modal-meta-item">
                <span class="icon">📅</span>
                <span>${longDate}</span>
              </div>
              ${hasCoords ? html`
                <div class="modal-meta-item">
                  <span class="icon">📍</span>
                  <span>${Number(lat).toFixed(3)}, ${Number(lon).toFixed(3)}</span>
                </div>
              ` : ''}
            </div>
          </div>
        </div>
      </div>
    `;
  }
}

customElements.define('story-modal', StoryModal);
