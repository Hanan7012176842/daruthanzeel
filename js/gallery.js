/**
 * Gallery Filtering & Accessible Lightbox System
 */

(function () {
  'use strict';

  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-card');
  const lightbox = document.getElementById('galleryLightbox');
  const lightboxImg = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let activeIndex = 0;
  let visibleItems = [];

  /* ==========================================
     1. CATEGORY FILTERING
     ========================================== */
  function updateVisibleItems() {
    visibleItems = Array.from(galleryItems).filter(item => !item.classList.contains('is-hidden'));
  }

  function filterGallery(category) {
    galleryItems.forEach(item => {
      const itemCategory = item.getAttribute('data-category');
      if (category === 'all' || itemCategory === category) {
        item.classList.remove('is-hidden');
      } else {
        item.classList.add('is-hidden');
      }
    });

    updateVisibleItems();
  }

  function initFilters() {
    if (!filterButtons.length) return;

    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        filterButtons.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });

        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');

        const category = btn.getAttribute('data-filter');
        filterGallery(category);
      });
    });

    updateVisibleItems();
  }

  /* ==========================================
     2. ACCESSIBLE LIGHTBOX MODAL
     ========================================== */
  function openLightbox(index) {
    if (!lightbox || !visibleItems[index]) return;

    activeIndex = index;
    const currentCard = visibleItems[activeIndex];
    const imgElement = currentCard.querySelector('img, svg');
    const title = currentCard.querySelector('.gallery-title')?.textContent || 'Gallery View';
    const badge = currentCard.querySelector('.gallery-category-badge')?.textContent || '';

    // Handle either SVG or IMG source
    if (imgElement.tagName.toLowerCase() === 'img') {
      lightboxImg.src = imgElement.src;
      lightboxImg.alt = imgElement.alt || title;
      lightboxImg.style.display = 'block';
    } else {
      // If inline SVG representation
      const svgClone = imgElement.cloneNode(true);
      svgClone.setAttribute('width', '100%');
      svgClone.setAttribute('height', '100%');
      lightboxImg.parentElement.innerHTML = '';
      lightboxImg.parentElement.appendChild(svgClone);
    }

    if (lightboxCaption) {
      lightboxCaption.textContent = badge ? `[${badge}] ${title}` : title;
    }

    lightbox.classList.add('is-active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    if (visibleItems[activeIndex]) {
      visibleItems[activeIndex].focus();
    }
  }

  function navigateLightbox(direction) {
    if (!visibleItems.length) return;

    if (direction === 'next') {
      activeIndex = (activeIndex + 1) % visibleItems.length;
    } else {
      activeIndex = (activeIndex - 1 + visibleItems.length) % visibleItems.length;
    }

    openLightbox(activeIndex);
  }

  function initLightbox() {
    if (!lightbox) return;

    // Attach click listeners to cards
    galleryItems.forEach(card => {
      card.addEventListener('click', () => {
        updateVisibleItems();
        const index = visibleItems.indexOf(card);
        if (index !== -1) {
          openLightbox(index);
        }
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          updateVisibleItems();
          const index = visibleItems.indexOf(card);
          if (index !== -1) {
            openLightbox(index);
          }
        }
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    if (lightboxPrev) {
      lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        navigateLightbox('prev');
      });
    }

    if (lightboxNext) {
      lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        navigateLightbox('next');
      });
    }

    // Close on backdrop click
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('is-active')) return;

      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        navigateLightbox('next');
      } else if (e.key === 'ArrowLeft') {
        navigateLightbox('prev');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initFilters();
    initLightbox();
  });
})();
