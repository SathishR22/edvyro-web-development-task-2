(() => {
  'use strict';

  // 1. Light scroll animations (switched off when prefers-reduced-motion is enabled)
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealNodes = document.querySelectorAll('[data-reveal]');

  if (!reducedMotion && 'IntersectionObserver' in window && revealNodes.length > 0) {
    document.documentElement.classList.add('has-motion');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    revealNodes.forEach((node) => observer.observe(node));
  }

  // 2. Menu card quick-select into the enquiry form
  const itemSelect = document.getElementById('menu-item');
  const selectButtons = document.querySelectorAll('[data-select-item]');
  selectButtons.forEach((link) => {
    link.addEventListener('click', () => {
      if (!itemSelect) return;
      const chosen = link.getAttribute('data-select-item');
      if (chosen) {
        itemSelect.value = chosen;
        updateDateMinimum();
      }
    });
  });

  // 3. Enquiry form validation matching content/enquiry_form_spec.md
  const form = document.getElementById('enquiry-form');
  if (!form) return;

  const nameInput = document.getElementById('customer-name');
  const phoneInput = document.getElementById('customer-phone');
  const emailInput = document.getElementById('customer-email');
  const quantityInput = document.getElementById('quantity');
  const dateInput = document.getElementById('date-needed');
  const fulfilmentInputs = form.querySelectorAll('input[name="fulfilment"]');
  const addressInput = document.getElementById('delivery-address');
  const addressReqLabel = document.getElementById('address-requirement');
  const successBanner = document.getElementById('form-success');

  function formatLocalDate(dateObj) {
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function getTodayString() {
    return formatLocalDate(new Date());
  }

  function getTomorrowString() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return formatLocalDate(tomorrow);
  }

  function isCustomCakeSelected() {
    return itemSelect && itemSelect.value === 'Custom birthday cake';
  }

  function updateDateMinimum() {
    if (!dateInput) return;
    dateInput.min = isCustomCakeSelected() ? getTomorrowString() : getTodayString();
  }

  function getSelectedFulfilment() {
    const checked = form.querySelector('input[name="fulfilment"]:checked');
    return checked ? checked.value : '';
  }

  function updateAddressRequirement() {
    const isDelivery = getSelectedFulfilment() === 'delivery';
    if (addressInput) {
      addressInput.required = isDelivery;
    }
    if (addressReqLabel) {
      addressReqLabel.textContent = isDelivery ? '(required)' : '(required for delivery)';
      addressReqLabel.className = isDelivery ? 'req-label' : 'opt-label';
    }
    if (!isDelivery) {
      setError(addressInput, 'delivery-address-error', '');
    }
  }

  function setError(field, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (errorEl) {
      errorEl.textContent = message;
    }
    if (field) {
      if (message) {
        field.setAttribute('aria-invalid', 'true');
      } else {
        field.removeAttribute('aria-invalid');
      }
    }
    return !message;
  }

  function validateName() {
    const value = nameInput.value.trim();
    if (value.length < 2 || value.length > 60) {
      return setError(nameInput, 'customer-name-error', 'Please enter your name.');
    }
    return setError(nameInput, 'customer-name-error', '');
  }

  function validatePhone() {
    const raw = phoneInput.value.trim();
    const cleaned = raw.replace(/[\s-]/g, '');
    const normalized = cleaned.startsWith('+91') ? cleaned.slice(3) : cleaned;
    const isTenDigits = /^\d{10}$/.test(normalized);
    if (!isTenDigits) {
      return setError(phoneInput, 'customer-phone-error', 'Enter a 10-digit phone number.');
    }
    return setError(phoneInput, 'customer-phone-error', '');
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    if (value === '') {
      return setError(emailInput, 'customer-email-error', '');
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(value)) {
      return setError(emailInput, 'customer-email-error', 'Check the email address.');
    }
    return setError(emailInput, 'customer-email-error', '');
  }

  function validateItem() {
    if (!itemSelect.value) {
      return setError(itemSelect, 'menu-item-error', 'Choose an item.');
    }
    return setError(itemSelect, 'menu-item-error', '');
  }

  function validateQuantity() {
    const raw = quantityInput.value.trim();
    const num = Number(raw);
    if (!raw || !Number.isInteger(num) || num < 1 || num > 20) {
      return setError(quantityInput, 'quantity-error', 'Choose between 1 and 20.');
    }
    return setError(quantityInput, 'quantity-error', '');
  }

  function validateDate() {
    const value = dateInput.value;
    const today = getTodayString();
    const tomorrow = getTomorrowString();

    if (!value) {
      const msg = isCustomCakeSelected()
        ? "Custom cakes need 24 hours' notice."
        : 'Choose today or a later date.';
      return setError(dateInput, 'date-needed-error', msg);
    }

    if (isCustomCakeSelected() && value < tomorrow) {
      return setError(dateInput, 'date-needed-error', "Custom cakes need 24 hours' notice.");
    }

    if (value < today) {
      return setError(dateInput, 'date-needed-error', 'Choose today or a later date.');
    }

    return setError(dateInput, 'date-needed-error', '');
  }

  function validateFulfilment() {
    const choice = getSelectedFulfilment();
    if (!choice) {
      return setError(null, 'fulfilment-error', 'Choose delivery or pickup.');
    }
    return setError(null, 'fulfilment-error', '');
  }

  function validateAddress() {
    if (getSelectedFulfilment() !== 'delivery') {
      return setError(addressInput, 'delivery-address-error', '');
    }
    const value = addressInput.value.trim();
    if (value.length < 10 || value.length > 200) {
      return setError(addressInput, 'delivery-address-error', 'Add the delivery address.');
    }
    return setError(addressInput, 'delivery-address-error', '');
  }

  updateDateMinimum();
  updateAddressRequirement();

  nameInput.addEventListener('blur', validateName);
  phoneInput.addEventListener('blur', validatePhone);
  emailInput.addEventListener('blur', validateEmail);
  itemSelect.addEventListener('change', () => {
    updateDateMinimum();
    validateItem();
    if (dateInput.value) validateDate();
  });
  quantityInput.addEventListener('blur', validateQuantity);
  dateInput.addEventListener('change', validateDate);
  fulfilmentInputs.forEach((radio) => {
    radio.addEventListener('change', () => {
      updateAddressRequirement();
      validateFulfilment();
    });
  });
  addressInput.addEventListener('blur', validateAddress);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (successBanner) successBanner.hidden = true;

    const checks = [
      { ok: validateName(), el: nameInput },
      { ok: validatePhone(), el: phoneInput },
      { ok: validateEmail(), el: emailInput },
      { ok: validateItem(), el: itemSelect },
      { ok: validateQuantity(), el: quantityInput },
      { ok: validateDate(), el: dateInput },
      { ok: validateFulfilment(), el: fulfilmentInputs[0] },
      { ok: validateAddress(), el: addressInput }
    ];

    const firstInvalid = checks.find((check) => !check.ok);
    if (firstInvalid) {
      if (firstInvalid.el) firstInvalid.el.focus();
      return;
    }

    if (successBanner) {
      successBanner.hidden = false;
      successBanner.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'nearest' });
    }
    form.reset();
    updateDateMinimum();
    updateAddressRequirement();
  });
})();
