/**
 * Core Application Script
 * Handles navigation, mobile drawer, sticky header, accessibility & global UI
 */

(function () {
  'use strict';

  // DOM Elements
  const header = document.querySelector('.site-header');
  const mobileToggle = document.getElementById('mobileNavToggle');
  const mobileClose = document.getElementById('mobileNavClose');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileBackdrop = document.getElementById('mobileDrawerBackdrop');
  const drawerSubmenuToggle = document.querySelector('.drawer-submenu-toggle');
  const drawerSubmenu = document.querySelector('.drawer-submenu');

  /* ==========================================
     1. STICKY HEADER OBSERVER
     ========================================== */
  function initStickyHeader() {
    if (!header) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    }, { passive: true });
  }

  /* ==========================================
     2. MOBILE NAVIGATION DRAWER
     ========================================== */
  function openMobileNav() {
    if (!mobileDrawer || !mobileBackdrop) return;
    mobileDrawer.classList.add('is-open');
    mobileBackdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'true');
    if (mobileClose) mobileClose.focus();
  }

  function closeMobileNav() {
    if (!mobileDrawer || !mobileBackdrop) return;
    mobileDrawer.classList.remove('is-open');
    mobileBackdrop.classList.remove('is-open');
    document.body.style.overflow = '';
    if (mobileToggle) {
      mobileToggle.setAttribute('aria-expanded', 'false');
      mobileToggle.focus();
    }
  }

  function initMobileNav() {
    if (mobileToggle) {
      mobileToggle.addEventListener('click', openMobileNav);
    }
    if (mobileClose) {
      mobileClose.addEventListener('click', closeMobileNav);
    }
    if (mobileBackdrop) {
      mobileBackdrop.addEventListener('click', closeMobileNav);
    }

    // Escape key closes drawer
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer && mobileDrawer.classList.contains('is-open')) {
        closeMobileNav();
      }
    });

    // Mobile submenu toggle
    if (drawerSubmenuToggle && drawerSubmenu) {
      drawerSubmenuToggle.addEventListener('click', (e) => {
        e.preventDefault();
        const isExpanded = drawerSubmenu.classList.toggle('is-expanded');
        drawerSubmenuToggle.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
        const icon = drawerSubmenuToggle.querySelector('svg');
        if (icon) {
          icon.style.transform = isExpanded ? 'rotate(180deg)' : 'rotate(0deg)';
        }
      });
    }
  }

  /* ==========================================
     3. ACTIVE NAVIGATION HIGHLIGHTING
     ========================================== */
  function initActiveNav() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link, .drawer-link, .drawer-sublink');

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      if (href) {
        const linkPath = href.split('/').pop();
        if (linkPath === currentPath || (currentPath === '' && linkPath === 'index.html')) {
          link.classList.add('active');
          link.setAttribute('aria-current', 'page');
        }
      }
    });
  }

  /* ==========================================
     4. GLOBAL TOAST NOTIFICATION UTILITY
     ========================================== */
  window.showToast = function (message, type = 'info') {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type === 'success' ? 'toast-success' : type === 'error' ? 'toast-error' : ''}`;
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'assertive');
    toast.textContent = message;

    container.appendChild(toast);

    // Trigger animate in
    requestAnimationFrame(() => {
      toast.classList.add('is-show');
    });

    // Auto dismiss
    setTimeout(() => {
      toast.classList.remove('is-show');
      setTimeout(() => toast.remove(), 400);
    }, 4500);
  };

  /* ==========================================
     5. BOOTSTRAP
     ========================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initStickyHeader();
    initMobileNav();
    initActiveNav();
  });
})();
