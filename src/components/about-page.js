// =============================================
// about-page.js — Lit Component 6: About / Developer Profile
// Shadow DOM: DINONAKTIFKAN (bergantung pada Bootstrap + Sass)
// Halaman profil developer — Kriteria 3 (desain berbeda)
// =============================================
import { LitElement, html } from 'lit';
import { t, onLocaleChange } from '../utils/i18n.js';

export class AboutPage extends LitElement {

  createRenderRoot() {
    return this;
  }

  constructor() {
    super();
    this._unsubLocale = onLocaleChange(() => this.requestUpdate());
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._unsubLocale?.();
  }

  render() {
    return html`
      <!-- ---- About Hero ---- -->
      <section class="about-hero">
        <div class="container">
          <div class="about-hero__content">
            <p class="about-hero__eyebrow">${t('about.title')}</p>
            <h1 class="about-hero__title">StoryNest</h1>
            <p class="about-hero__subtitle">
              Platform berbagi cerita yang menghubungkan orang-orang
              dari seluruh penjuru dunia melalui kisah dan pengalaman mereka.
            </p>
          </div>
        </div>
      </section>

      <!-- ---- Developer Profile ---- -->
      <section class="section">
        <div class="container">
          <h2 class="section__title">${t('about.developer')}</h2>

          <div class="developer-card mb-5">
            <div class="developer-card__avatar">D</div>
            <div class="developer-card__info">
              <h3 class="developer-card__name">Andry Adi Satriya</h3>
              <p class="developer-card__role">Frontend Developer · Dicoding Student</p>
              <p class="developer-card__bio">
                Mahasiswa yang sedang mendalami web development dengan fokus pada
                teknologi modern seperti Web Components, Lit, Bootstrap, dan Sass.
                Passionate dalam membangun pengalaman pengguna yang indah dan fungsional.
              </p>

              <!-- Skills -->
              <div class="mb-3">
                ${['HTML5', 'CSS3', 'JavaScript', 'Lit', 'Bootstrap', 'Sass', 'Web Components', 'Webpack'].map(skill => html`
                  <span class="skill-badge">${skill}</span>
                `)}
              </div>

              <!-- Social Links -->
              <div class="developer-card__socials">
                <a href="#" class="developer-card__social-btn" title="GitHub" target="_blank">
                  <i class="bi bi-github"></i>
                </a>
                <a href="#" class="developer-card__social-btn" title="LinkedIn" target="_blank">
                  <i class="bi bi-linkedin"></i>
                </a>
                <a href="#" class="developer-card__social-btn" title="Instagram" target="_blank">
                  <i class="bi bi-instagram"></i>
                </a>
                <a href="#" class="developer-card__social-btn" title="Email" target="_blank">
                  <i class="bi bi-envelope"></i>
                </a>
              </div>
            </div>
          </div>

          <!-- ---- App Info & Tech Stack (Bootstrap Grid) ---- -->
          <div class="row g-4">
            <!-- App Info Card -->
            <div class="col-12 col-md-6">
              <div class="app-info-card">
                <h3 class="app-info-card__title">${t('about.tech')}</h3>
                <ul class="app-info-card__list">
                  <li>
                    <i class="bi bi-lightning-charge-fill"></i>
                    <span><strong>Lit</strong> — Web Components framework modern</span>
                  </li>
                  <li>
                    <i class="bi bi-bootstrap-fill"></i>
                    <span><strong>Bootstrap 5</strong> — CSS framework responsif</span>
                  </li>
                  <li>
                    <i class="bi bi-palette-fill"></i>
                    <span><strong>Sass</strong> — CSS preprocessor modular</span>
                  </li>
                  <li>
                    <i class="bi bi-box-seam"></i>
                    <span><strong>Webpack 5</strong> — Module bundler</span>
                  </li>
                  <li>
                    <i class="bi bi-globe"></i>
                    <span><strong>Intl API</strong> — Internasionalisasi tanggal</span>
                  </li>
                </ul>
              </div>
            </div>

            <!-- Features Card -->
            <div class="col-12 col-md-6">
              <div class="card h-100 p-4">
                <h3 style="font-family:'Playfair Display',serif;font-size:1.5rem;font-weight:800;margin-bottom:1.5rem;">
                  Fitur Aplikasi
                </h3>
                <ul class="list-group list-group-flush">
                  <li class="list-group-item d-flex align-items-center gap-3 px-0">
                    <span class="badge bg-primary rounded-pill">1</span>
                    Jelajahi cerita dari DATA.json
                  </li>
                  <li class="list-group-item d-flex align-items-center gap-3 px-0">
                    <span class="badge bg-primary rounded-pill">2</span>
                    Tambah cerita baru dengan foto
                  </li>
                  <li class="list-group-item d-flex align-items-center gap-3 px-0">
                    <span class="badge bg-primary rounded-pill">3</span>
                    Dukungan dua bahasa (ID & EN)
                  </li>
                  <li class="list-group-item d-flex align-items-center gap-3 px-0">
                    <span class="badge bg-primary rounded-pill">4</span>
                    Format tanggal yang mudah dibaca
                  </li>
                  <li class="list-group-item d-flex align-items-center gap-3 px-0">
                    <span class="badge bg-primary rounded-pill">5</span>
                    Desain responsif mobile-first
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- ---- Bootstrap Accordion: FAQ ---- -->
          <div class="mt-5">
            <h2 class="section__title mb-4">FAQ</h2>
            <div class="accordion" id="faqAccordion">
              <div class="accordion-item">
                <h2 class="accordion-header">
                  <button class="accordion-button" type="button"
                    data-bs-toggle="collapse" data-bs-target="#faq1">
                    Apa itu StoryNest?
                  </button>
                </h2>
                <div id="faq1" class="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
                  <div class="accordion-body">
                    StoryNest adalah platform berbagi cerita yang memungkinkan pengguna
                    untuk membagikan pengalaman dan momen berharga mereka melalui teks dan foto.
                    Dibangun sebagai submission proyek Dicoding menggunakan teknologi web modern.
                  </div>
                </div>
              </div>
              <div class="accordion-item">
                <h2 class="accordion-header">
                  <button class="accordion-button collapsed" type="button"
                    data-bs-toggle="collapse" data-bs-target="#faq2">
                    Teknologi apa yang digunakan?
                  </button>
                </h2>
                <div id="faq2" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                  <div class="accordion-body">
                    Aplikasi ini dibangun menggunakan <strong>Lit</strong> untuk Web Components,
                    <strong>Bootstrap 5</strong> untuk styling dan layout,
                    <strong>Sass</strong> sebagai CSS preprocessor,
                    dan <strong>Webpack 5</strong> sebagai bundler.
                  </div>
                </div>
              </div>
              <div class="accordion-item">
                <h2 class="accordion-header">
                  <button class="accordion-button collapsed" type="button"
                    data-bs-toggle="collapse" data-bs-target="#faq3">
                    Bagaimana cara menambah cerita?
                  </button>
                </h2>
                <div id="faq3" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                  <div class="accordion-body">
                    Klik tombol <strong>"Tambah Cerita"</strong> di navbar, isi form dengan
                    deskripsi minimal 20 karakter, unggah foto, lalu klik
                    <strong>"Bagikan Cerita"</strong>. Ceritamu akan langsung muncul di beranda.
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    `;
  }
}

customElements.define('about-page', AboutPage);
