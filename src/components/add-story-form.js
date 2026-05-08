// =============================================
// add-story-form.js — Lit Component 5: Tambah Story Form
// Shadow DOM: DINONAKTIFKAN (pakai Bootstrap Form Validation + Sass)
// Kriteria: Bootstrap form validation, photo upload, description
// =============================================
import { LitElement, html } from 'lit';
import { addStory } from '../utils/storiesData.js';
import { t, onLocaleChange } from '../utils/i18n.js';
import { navigateTo } from '../utils/router.js';

export class AddStoryForm extends LitElement {

  createRenderRoot() {
    return this;
  }

  static get properties() {
    return {
      submitting:      { type: Boolean },
      submitted:       { type: Boolean },
      descValue:       { type: String },
      photoFile:       { type: Object },
      photoPreviewUrl: { type: String },
      errors:          { type: Object },
      charCount:       { type: Number },
    };
  }

  constructor() {
    super();
    this.submitting      = false;
    this.submitted       = false;
    this.descValue       = '';
    this.photoFile       = null;
    this.photoPreviewUrl = null;
    this.errors          = {};
    this.charCount       = 0;
    this._unsubLocale    = onLocaleChange(() => this.requestUpdate());
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._unsubLocale?.();
    // Revoke object URL to avoid memory leak
    if (this.photoPreviewUrl) {
      URL.revokeObjectURL(this.photoPreviewUrl);
    }
  }

  // ---- Validation ----
  _validate() {
    const errs = {};

    if (!this.descValue.trim()) {
      errs.description = t('form.required');
    } else if (this.descValue.trim().length < 20) {
      errs.description = t('form.desc.short');
    }

    if (!this.photoFile) {
      errs.photo = t('form.photo.required');
    }

    this.errors = errs;
    return Object.keys(errs).length === 0;
  }

  // ---- Handle Description Input ----
  _onDescInput(e) {
    this.descValue = e.target.value;
    this.charCount = this.descValue.length;
    // Clear error on type
    if (this.errors.description) {
      this.errors = { ...this.errors, description: null };
    }
  }

  // ---- Handle Photo Upload ----
  _onPhotoChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate type
    if (!file.type.startsWith('image/')) {
      this.errors = { ...this.errors, photo: 'File harus berupa gambar.' };
      return;
    }
    // Validate size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      this.errors = { ...this.errors, photo: 'Ukuran file maksimal 5MB.' };
      return;
    }

    this.photoFile = file;
    if (this.photoPreviewUrl) URL.revokeObjectURL(this.photoPreviewUrl);
    this.photoPreviewUrl = URL.createObjectURL(file);

    if (this.errors.photo) {
      this.errors = { ...this.errors, photo: null };
    }
  }

  // ---- Remove Photo ----
  _removePhoto(e) {
    e.stopPropagation();
    this.photoFile       = null;
    this.photoPreviewUrl = null;
    // Reset file input
    const input = this.querySelector('#photoInput');
    if (input) input.value = '';
  }

  // ---- Handle Drag & Drop ----
  _onDragOver(e) {
    e.preventDefault();
    e.currentTarget.classList.add('drag-over');
  }

  _onDragLeave(e) {
    e.currentTarget.classList.remove('drag-over');
  }

  _onDrop(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');
    const file = e.dataTransfer?.files?.[0];
    if (file) {
      // Simulate change event
      this._processFile(file);
    }
  }

  _processFile(file) {
    if (!file.type.startsWith('image/')) return;
    if (file.size > 5 * 1024 * 1024) {
      this.errors = { ...this.errors, photo: 'Ukuran file maksimal 5MB.' };
      return;
    }
    this.photoFile = file;
    if (this.photoPreviewUrl) URL.revokeObjectURL(this.photoPreviewUrl);
    this.photoPreviewUrl = URL.createObjectURL(file);
    this.errors = { ...this.errors, photo: null };
  }

  // ---- Submit ----
  async _onSubmit(e) {
    e.preventDefault();

    // Bootstrap-style: add 'was-validated' to form
    e.target.classList.add('was-validated');

    if (!this._validate()) return;

    this.submitting = true;
    try {
      const result = await addStory({
        description: this.descValue,
        photoFile:   this.photoFile,
      });

      if (result.success) {
        this.submitted = true;
        // Show success toast
        this._showToast(t('form.success'), 'success');
        // Redirect after 2s
        setTimeout(() => navigateTo('#/'), 2000);
      }
    } catch (err) {
      this._showToast(t('form.error'), 'danger');
    } finally {
      this.submitting = false;
    }
  }

  // ---- Show Bootstrap Toast ----
  _showToast(message, type = 'success') {
    const toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) return;

    const id   = `toast-${Date.now()}`;
    const icon = type === 'success' ? 'bi-check-circle-fill' : 'bi-exclamation-circle-fill';
    const color = type === 'success' ? '#198754' : '#e94560';

    toastContainer.insertAdjacentHTML('beforeend', `
      <div id="${id}" class="toast" role="alert" aria-live="assertive" aria-atomic="true">
        <div class="toast-header">
          <i class="bi ${icon} me-2" style="color:${color}"></i>
          <strong class="me-auto">StoryNest</strong>
          <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
        </div>
        <div class="toast-body">${message}</div>
      </div>
    `);

    if (window.bootstrap) {
      const toastEl = document.getElementById(id);
      const toast = new window.bootstrap.Toast(toastEl, { delay: 4000 });
      toast.show();
      toastEl.addEventListener('hidden.bs.toast', () => toastEl.remove());
    }
  }

  _getCharClass() {
    if (this.charCount > 400) return 'danger';
    if (this.charCount > 300) return 'warning';
    return '';
  }

  render() {
    if (this.submitted) {
      return html`
        <div class="form-page">
          <div class="container">
            <div class="form-wrapper mx-auto" style="max-width:480px;text-align:center;padding:3rem 2rem;">
              <div style="font-size:4rem;margin-bottom:1rem;">🎉</div>
              <h2 style="font-family:'Playfair Display',serif;font-size:1.75rem;font-weight:800;margin-bottom:.75rem;">
                Cerita Berhasil Dibagikan!
              </h2>
              <p style="color:#6c757d;margin-bottom:1.5rem;">
                Ceritamu akan segera muncul di beranda.
              </p>
              <div class="spinner-border text-danger" role="status" style="width:1.5rem;height:1.5rem;">
                <span class="visually-hidden">Loading...</span>
              </div>
              <p style="font-size:.875rem;color:#adb5bd;margin-top:.75rem;">Mengalihkan ke beranda...</p>
            </div>
          </div>
        </div>
      `;
    }

    return html`
      <div class="form-page">
        <div class="container">

          <div class="form-wrapper">
            <!-- Form Header -->
            <div class="form-header">
              <p class="form-header__eyebrow">StoryNest</p>
              <h1 class="form-header__title">${t('form.title')}</h1>
              <p class="form-header__subtitle">${t('form.subtitle')}</p>
            </div>

            <!-- Form Body -->
            <div class="form-body">
              <!--
                Bootstrap Form Validation (Kriteria 5)
                class="needs-validation" + novalidate + was-validated via JS
              -->
              <form
                id="addStoryForm"
                class="needs-validation"
                novalidate
                @submit="${this._onSubmit}">

                <!-- Description Field -->
                <div class="form-group-custom">
                  <label class="form-label" for="descInput">
                    <i class="bi bi-pencil-square"></i>
                    ${t('form.description')}
                    <span class="text-danger ms-1">*</span>
                  </label>

                  <textarea
                    id="descInput"
                    class="form-control ${this.errors.description ? 'is-invalid' : (this.charCount >= 20 ? 'is-valid' : '')}"
                    rows="6"
                    maxlength="500"
                    placeholder="${t('form.description.ph')}"
                    required
                    minlength="20"
                    .value="${this.descValue}"
                    @input="${this._onDescInput}">
                  </textarea>

                  <!-- Char count -->
                  <div class="char-count ${this._getCharClass()}">
                    ${this.charCount}/500
                  </div>

                  <!-- Bootstrap Feedback -->
                  <div class="valid-feedback">
                    <i class="bi bi-check-circle"></i> Deskripsi sudah cukup!
                  </div>
                  <div class="invalid-feedback">
                    ${this.errors.description || t('form.desc.short')}
                  </div>

                  <small class="text-muted mt-1 d-block">
                    <i class="bi bi-info-circle me-1"></i>${t('form.description.help')}
                  </small>
                </div>

                <!-- Photo Upload Field -->
                <div class="form-group-custom">
                  <label class="form-label" for="photoInput">
                    <i class="bi bi-image"></i>
                    ${t('form.photo')}
                    <span class="text-danger ms-1">*</span>
                  </label>

                  <!-- Custom Photo Upload Zone -->
                  <div
                    class="photo-upload ${this.photoPreviewUrl ? 'has-preview' : ''} ${this.errors.photo ? 'border-danger' : ''}"
                    @dragover="${this._onDragOver}"
                    @dragleave="${this._onDragLeave}"
                    @drop="${this._onDrop}">

                    <!-- Default state -->
                    <i class="bi bi-cloud-upload photo-upload__icon"></i>
                    <p class="photo-upload__text">${t('form.photo.hint')}</p>
                    <p class="photo-upload__hint">${t('form.photo.types')}</p>

                    <!-- Hidden file input -->
                    <input
                      type="file"
                      id="photoInput"
                      class="photo-upload__input"
                      accept="image/*"
                      required
                      @change="${this._onPhotoChange}"
                    />

                    <!-- Preview -->
                    <div class="photo-upload__preview">
                      ${this.photoPreviewUrl ? html`
                        <img src="${this.photoPreviewUrl}" alt="Preview foto" />
                        <button
                          type="button"
                          class="photo-upload__preview-remove"
                          @click="${this._removePhoto}"
                          title="Hapus foto">
                          <i class="bi bi-x"></i>
                        </button>
                      ` : ''}
                    </div>
                  </div>

                  ${this.errors.photo ? html`
                    <div class="text-danger mt-1" style="font-size:.8125rem;">
                      <i class="bi bi-exclamation-circle me-1"></i>${this.errors.photo}
                    </div>
                  ` : ''}

                  ${this.photoFile ? html`
                    <small class="text-success mt-1 d-block">
                      <i class="bi bi-check-circle me-1"></i>
                      ${this.photoFile.name}
                      (${(this.photoFile.size / 1024).toFixed(0)} KB)
                    </small>
                  ` : ''}
                </div>

                <!-- Action Buttons (Bootstrap Grid) -->
                <div class="row g-3 mt-2">
                  <div class="col-12 col-sm-4">
                    <a href="#/" class="btn btn-outline-secondary w-100" type="button">
                      <i class="bi bi-arrow-left me-2"></i>${t('btn.back')}
                    </a>
                  </div>
                  <div class="col-12 col-sm-8">
                    <button
                      type="submit"
                      class="btn-submit"
                      ?disabled="${this.submitting}">
                      ${this.submitting ? html`
                        <span class="spinner-border spinner-border-sm me-2" role="status"></span>
                        ${t('form.submitting')}
                      ` : html`
                        <i class="bi bi-send-fill me-2"></i>${t('form.submit')}
                      `}
                    </button>
                  </div>
                </div>

              </form>
            </div>
          </div>

        </div>
      </div>

      <!-- Toast Container -->
      <div class="toast-container" id="toastContainer"></div>
    `;
  }
}

customElements.define('add-story-form', AddStoryForm);
