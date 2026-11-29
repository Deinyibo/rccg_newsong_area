/* Grace Community Church — main interactions */

(function () {
  'use strict';

  /* Safe localStorage: catches SecurityError and falls back to memory */
  const safeStore = (() => {
    let memory = {};
    return {
      get(key) {
        try {
          const value = localStorage.getItem(key);
          return value === null ? undefined : JSON.parse(value);
        } catch (e) {
          return memory[key];
        }
      },
      set(key, value) {
        try {
          localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
          memory[key] = value;
        }
      },
      remove(key) {
        try {
          localStorage.removeItem(key);
        } catch (e) {
          delete memory[key];
        }
      }
    };
  })();

  /* Header scroll state */
  const header = document.querySelector('[data-header-scrolled]');
  if (header) {
    const updateHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 20);
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  /* Mobile menu */
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const mainNav = document.querySelector('[data-main-nav]');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* Modal system */
  const modalOverlay = document.querySelector('[data-modal-overlay]');
  const modalTitle = document.querySelector('[data-modal-title]');
  const modalMessage = document.querySelector('[data-modal-message]');
  const modalConfirm = document.querySelector('[data-modal-confirm]');
  const modalCancel = document.querySelector('[data-modal-cancel]');

  function openModal({ title, message, showCancel = false, confirmText = 'OK', onConfirm = null }) {
    if (!modalOverlay || !modalTitle || !modalMessage || !modalConfirm) return;
    modalTitle.textContent = title;
    modalMessage.textContent = message;
    modalConfirm.textContent = confirmText;
    if (modalCancel) {
      modalCancel.style.display = showCancel ? 'inline-flex' : 'none';
    }
    modalOverlay.classList.add('is-open');

    const confirmHandler = () => {
      closeModal();
      if (typeof onConfirm === 'function') onConfirm();
      modalConfirm.removeEventListener('click', confirmHandler);
    };
    modalConfirm.addEventListener('click', confirmHandler);

    modalCancel?.addEventListener('click', () => closeModal(), { once: true });
  }

  function closeModal() {
    modalOverlay?.classList.remove('is-open');
  }

  modalOverlay?.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  /* Plan your visit form */
  const visitForm = document.querySelector('[data-visit-form]');
  if (visitForm) {
    visitForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(visitForm);
      const data = Object.fromEntries(formData.entries());
      safeStore.set('plannedVisit', { ...data, savedAt: new Date().toISOString() });
      openModal({
        title: 'We\'re saving you a seat',
        message: 'Thanks for letting us know you\'re coming. Our welcome team will look out for you on Sunday.',
        confirmText: 'Done'
      });
      visitForm.reset();
    });
  }

  /* Contact form */
  const contactForm = document.querySelector('[data-contact-form]');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData.entries());
      safeStore.set('contactMessage', { ...data, savedAt: new Date().toISOString() });
      openModal({
        title: 'Message received',
        message: 'Thank you for getting in touch. Someone from the church office will get back to you soon.',
        confirmText: 'Done'
      });
      contactForm.reset();
    });
  }

  /* Sermon archive: load more */
  const loadMoreBtn = document.querySelector('[data-load-more]');
  const sermonList = document.querySelector('[data-sermon-list]');
  if (loadMoreBtn && sermonList) {
    const hiddenItems = sermonList.querySelectorAll('[data-hidden]');
    let nextIndex = 0;
    loadMoreBtn.addEventListener('click', () => {
      const batch = Array.from(hiddenItems).slice(nextIndex, nextIndex + 3);
      batch.forEach((item) => {
        item.removeAttribute('data-hidden');
        item.hidden = false;
        item.classList.add('fade-in');
      });
      nextIndex += batch.length;
      if (nextIndex >= hiddenItems.length) {
        loadMoreBtn.hidden = true;
      }
    });
  }

  /* Audio players: simple play one at a time */
  const sermonItems = document.querySelectorAll('[data-audio-src]');
  sermonItems.forEach((item) => {
    const playBtn = item.querySelector('[data-play]');
    const audioEl = item.querySelector('audio');
    if (!playBtn || !audioEl) return;

    playBtn.addEventListener('click', () => {
      document.querySelectorAll('audio').forEach((a) => {
        if (a !== audioEl) {
          a.pause();
          a.currentTime = 0;
        }
      });
      if (audioEl.paused) {
        audioEl.play();
        playBtn.setAttribute('aria-label', 'Pause');
      } else {
        audioEl.pause();
        playBtn.setAttribute('aria-label', 'Play');
      }
    });

    audioEl.addEventListener('ended', () => {
      playBtn.setAttribute('aria-label', 'Play');
    });
  });

  /* Photo gallery lightbox */
  const galleryItems = document.querySelectorAll('[data-gallery-item]');
  const lightbox = document.querySelector('[data-lightbox]');
  const lightboxImg = lightbox?.querySelector('img');
  const lightboxClose = lightbox?.querySelector('[data-lightbox-close]');

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (lightboxImg && img) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox?.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  function closeLightbox() {
    lightbox?.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  /* Media upload demo */
  const mediaUpload = document.querySelector('[data-media-upload]');
  const uploadedMedia = document.querySelector('[data-uploaded-media]');
  if (mediaUpload && uploadedMedia) {
    mediaUpload.addEventListener('change', (e) => {
      const files = Array.from(e.target.files || []);
      files.forEach((file) => {
        if (!file.type.startsWith('image/') && !file.type.startsWith('video/') && !file.type.startsWith('audio/')) return;
        const url = URL.createObjectURL(file);
        const wrapper = document.createElement('div');
        wrapper.className = 'media-thumb';

        if (file.type.startsWith('image/')) {
          const img = document.createElement('img');
          img.src = url;
          img.alt = file.name;
          wrapper.appendChild(img);
        } else if (file.type.startsWith('video/')) {
          const video = document.createElement('video');
          video.src = url;
          video.controls = true;
          video.preload = 'metadata';
          wrapper.appendChild(video);
        } else if (file.type.startsWith('audio/')) {
          const audio = document.createElement('audio');
          audio.src = url;
          audio.controls = true;
          wrapper.appendChild(audio);
        }

        uploadedMedia.appendChild(wrapper);
      });
      mediaUpload.value = '';
    });
  }

  /* Restore saved form drafts on page load */
  const draftForms = document.querySelectorAll('[data-restore-draft]');
  draftForms.forEach((form) => {
    const key = form.getAttribute('data-restore-draft');
    const draft = safeStore.get(key);
    if (draft && typeof draft === 'object') {
      Object.entries(draft).forEach(([name, value]) => {
        const field = form.querySelector(`[name="${name}"]`);
        if (field && name !== 'savedAt') field.value = value;
      });
    }
  });

  /* Footer year */
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  /* Contact modal (created dynamically so every page gets it) */
  const contactTriggers = document.querySelectorAll('[data-contact-trigger]');
  if (contactTriggers.length) {
    const contactModalHtml = `
      <div class="modal-overlay" data-contact-modal-overlay role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
        <div class="modal">
          <h3 id="contact-modal-title">Contact us</h3>
          <p>Send us a message and we'll get back to you soon.</p>
          <form class="form" data-contact-modal-form>
            <label>
              Your name
              <input type="text" name="name" required autocomplete="name">
            </label>
            <label>
              Email
              <input type="email" name="email" required autocomplete="email">
            </label>
            <label>
              Message
              <textarea name="message" rows="4" required></textarea>
            </label>
            <div class="modal-actions">
              <button type="button" class="btn btn-secondary" data-contact-modal-close>Cancel</button>
              <button type="submit" class="btn btn-primary">Send Message</button>
            </div>
          </form>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', contactModalHtml);

    const contactModalOverlay = document.querySelector('[data-contact-modal-overlay]');
    const contactModalClose = document.querySelector('[data-contact-modal-close]');
    const contactModalForm = document.querySelector('[data-contact-modal-form]');

    function openContactModal() {
      contactModalOverlay?.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }

    function closeContactModal() {
      contactModalOverlay?.classList.remove('is-open');
      document.body.style.overflow = '';
    }

    contactTriggers.forEach((trigger) => trigger.addEventListener('click', openContactModal));
    contactModalClose?.addEventListener('click', closeContactModal);
    contactModalOverlay?.addEventListener('click', (e) => {
      if (e.target === contactModalOverlay) closeContactModal();
    });

    contactModalForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(contactModalForm);
      const data = Object.fromEntries(formData.entries());
      safeStore.set('contactMessage', { ...data, savedAt: new Date().toISOString() });
      closeContactModal();
      openModal({
        title: 'Message received',
        message: 'Thank you for getting in touch. Someone from the church office will get back to you soon.',
        confirmText: 'Done'
      });
      contactModalForm.reset();
    });
  }
})();
