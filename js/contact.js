/**
 * Contact Form Controller & Security Layer
 * Implements client-side validation, sanitization, honeypot anti-spam, and rate-limiting
 */

(function () {
  'use strict';

  const contactForm = document.getElementById('institutionContactForm');
  const submitBtn = document.getElementById('contactSubmitBtn');
  const formSuccessAlert = document.getElementById('formSuccessAlert');

  // Rate Limiting Configuration: 1 submission per 30 seconds per client
  const SUBMISSION_COOLDOWN_MS = 30000;
  const STORAGE_KEY_LAST_SUBMIT = 'inst_form_last_submission';

  /* ==========================================
     1. SANITIZATION HELPER (XSS PREVENTION)
     ========================================== */
  function sanitizeInput(str) {
    if (typeof str !== 'string') return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
      .replace(/\//g, '&#x2F;')
      .trim();
  }

  /* ==========================================
     2. FIELD VALIDATORS
     ========================================== */
  const validators = {
    name: function (val) {
      if (!val || val.length < 2) return 'Please enter a valid full name (minimum 2 characters).';
      if (val.length > 80) return 'Name cannot exceed 80 characters.';
      // Reject suspect injection script tags
      if (/<[^>]*>/g.test(val)) return 'Invalid characters detected.';
      return null;
    },

    email: function (val) {
      if (!val) return 'Email address is required.';
      // Standard RFC 5322 compatible email pattern
      const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
      if (!emailRegex.test(val)) return 'Please provide a valid email address (e.g. name@example.com).';
      return null;
    },

    phone: function (val) {
      if (!val) return 'Contact telephone number is required.';
      // Allow international format, digits, spaces, plus, dashes, parentheses
      const cleanDigits = val.replace(/[\s\-\(\)\+]/g, '');
      if (cleanDigits.length < 7 || cleanDigits.length > 15) {
        return 'Please enter a valid telephone number (7-15 digits).';
      }
      return null;
    },

    message: function (val) {
      if (!val || val.length < 10) return 'Please enter your message (at least 10 characters).';
      if (val.length > 2000) return 'Message is too long (maximum 2,000 characters).';
      return null;
    }
  };

  function setFieldError(fieldId, errorMsg) {
    const field = document.getElementById(fieldId);
    const feedback = document.getElementById(`${fieldId}Error`);
    if (field) {
      if (errorMsg) {
        field.classList.add('is-invalid');
        field.setAttribute('aria-invalid', 'true');
      } else {
        field.classList.remove('is-invalid');
        field.removeAttribute('aria-invalid');
      }
    }
    if (feedback) {
      feedback.textContent = errorMsg || '';
      feedback.classList.toggle('is-visible', !!errorMsg);
    }
  }

  function clearAllErrors() {
    ['contactName', 'contactEmail', 'contactPhone', 'contactMessage'].forEach(id => {
      setFieldError(id, null);
    });
  }

  /* ==========================================
     3. FORM SUBMISSION HANDLER
     ========================================== */
  function handleContactSubmit(e) {
    e.preventDefault();
    clearAllErrors();

    // Anti-Spam Check: Honeypot field
    const honeypot = document.getElementById('website_url_hp');
    if (honeypot && honeypot.value.trim() !== '') {
      // Bot trapped silently
      console.warn('Spam submission detected and dropped.');
      if (window.showToast) {
        window.showToast('Your message has been received.', 'success');
      }
      contactForm.reset();
      return;
    }

    // Rate Limiting Check
    const lastSubmitTime = localStorage.getItem(STORAGE_KEY_LAST_SUBMIT);
    const now = Date.now();
    if (lastSubmitTime && now - parseInt(lastSubmitTime, 10) < SUBMISSION_COOLDOWN_MS) {
      const waitSeconds = Math.ceil((SUBMISSION_COOLDOWN_MS - (now - parseInt(lastSubmitTime, 10))) / 1000);
      if (window.showToast) {
        window.showToast(`Please wait ${waitSeconds} seconds before submitting another inquiry.`, 'error');
      }
      return;
    }

    // Extract values
    const rawName = document.getElementById('contactName')?.value || '';
    const rawEmail = document.getElementById('contactEmail')?.value || '';
    const rawPhone = document.getElementById('contactPhone')?.value || '';
    const rawSubject = document.getElementById('contactSubject')?.value || 'General Inquiry';
    const rawMessage = document.getElementById('contactMessage')?.value || '';

    // Validate inputs
    let hasError = false;

    const nameErr = validators.name(rawName.trim());
    if (nameErr) { setFieldError('contactName', nameErr); hasError = true; }

    const emailErr = validators.email(rawEmail.trim());
    if (emailErr) { setFieldError('contactEmail', emailErr); hasError = true; }

    const phoneErr = validators.phone(rawPhone.trim());
    if (phoneErr) { setFieldError('contactPhone', phoneErr); hasError = true; }

    const msgErr = validators.message(rawMessage.trim());
    if (msgErr) { setFieldError('contactMessage', msgErr); hasError = true; }

    if (hasError) {
      const firstInvalid = contactForm.querySelector('.is-invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Sanitize Clean Payload
    const sanitizedData = {
      name: sanitizeInput(rawName),
      email: sanitizeInput(rawEmail),
      phone: sanitizeInput(rawPhone),
      subject: sanitizeInput(rawSubject),
      message: sanitizeInput(rawMessage),
      csrfToken: document.getElementById('csrf_token')?.value || 'SECURE_TOKEN_STAMP'
    };

    // UI Loading State
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg class="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
          <path d="M12 2a10 10 0 0 1 10 10"></path>
        </svg>
        Sending Inquiry...
      `;
    }

    // Simulate safe dispatch to backend endpoint
    setTimeout(() => {
      localStorage.setItem(STORAGE_KEY_LAST_SUBMIT, Date.now().toString());

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `
          <span>Send Message</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="22" y1="2" x2="11" y2="13"></line>
            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
          </svg>
        `;
      }

      // Reset and display success
      contactForm.reset();
      if (formSuccessAlert) {
        formSuccessAlert.style.display = 'block';
        formSuccessAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      if (window.showToast) {
        window.showToast('Thank you! Your inquiry has been successfully sent to the admissions office.', 'success');
      }
    }, 1000);
  }

  /* ==========================================
     4. REAL-TIME CLEARING OF ERRORS
     ========================================== */
  function initLiveValidation() {
    ['contactName', 'contactEmail', 'contactPhone', 'contactMessage'].forEach(id => {
      const field = document.getElementById(id);
      if (field) {
        field.addEventListener('input', () => {
          if (field.classList.contains('is-invalid')) {
            setFieldError(id, null);
          }
        });
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (contactForm) {
      contactForm.addEventListener('submit', handleContactSubmit);
      initLiveValidation();
    }
  });
})();
