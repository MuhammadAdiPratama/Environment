/* ============================================
   SCRIPT.JS - ENVIRONS WEBSITE (FIXED)
   ============================================ */

(function() {
  'use strict';

  // -------------------------------------------
  // 1. HEADER SCROLL EFFECT
  // -------------------------------------------
  const header = document.getElementById('mainHeader');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  // -------------------------------------------
  // 2. CARD IMAGE ZOOM
  // -------------------------------------------
  document.querySelectorAll('.card-container').forEach(card => {
    const img = card.querySelector('.img-zoom');
    if (!img) return;

    card.addEventListener('mouseenter', () => img.classList.add('zoomed'));
    card.addEventListener('mouseleave', () => img.classList.remove('zoomed'));
  });

  // -------------------------------------------
  // 3. EVENT CAROUSEL
  // -------------------------------------------
  const eventCarousel = document.getElementById('eventCarousel');
  if (eventCarousel && typeof bootstrap !== 'undefined') {
    const carousel = new bootstrap.Carousel(eventCarousel);

    const prevBtn = document.querySelector('[data-bs-slide="prev"]');
    const nextBtn = document.querySelector('[data-bs-slide="next"]');

    if (prevBtn) prevBtn.addEventListener('click', () => carousel.prev());
    if (nextBtn) nextBtn.addEventListener('click', () => carousel.next());
  }

  // -------------------------------------------
  // 4. VOLUNTEER CARD CLICK
  // -------------------------------------------
  document.querySelectorAll('.volunteer-card').forEach(card => {
    card.addEventListener('click', function() {
      document.querySelectorAll('.volunteer-card').forEach(c => {
        if (c !== this) c.classList.remove('active');
      });
      this.classList.toggle('active');
    });
  });

  // -------------------------------------------
  // 5. BACK TO TOP BUTTON
  // -------------------------------------------
  const backToTopBtn = document.querySelector('.back-to-top');

  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTopBtn.style.visibility = 'visible';
        backToTopBtn.style.opacity = '1';
      } else {
        backToTopBtn.style.visibility = 'hidden';
        backToTopBtn.style.opacity = '0';
      }
    });

    backToTopBtn.addEventListener('click', e => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // default state
    backToTopBtn.style.visibility = 'hidden';
    backToTopBtn.style.opacity = '0';
    backToTopBtn.style.transition = 'visibility 0.3s, opacity 0.3s';
  }

  // -------------------------------------------
  // 6. DONATE FORM
  // -------------------------------------------
  const donateForm = document.querySelector('#donateModal form');

  if (donateForm) {
    donateForm.addEventListener('submit', function(event) {
      event.preventDefault();

      const nameInput = document.getElementById('donorName');
      const emailInput = document.getElementById('donorEmail');
      const amountInput = document.getElementById('donationAmount');
      const paymentSelect = document.getElementById('paymentMethod');
      const anonymousCheck = document.getElementById('anonymousCheck');

      const donorName = nameInput.value.trim();
      const donorEmail = emailInput.value.trim();
      const donationAmount = amountInput.value;
      const paymentMethod = paymentSelect.value;
      const isAnonymous = anonymousCheck.checked;

      // Validasi
      if (!donorName) {
        alert('Mohon isi nama lengkap Anda.');
        nameInput.focus();
        return;
      }

      if (!donorEmail || !/^\S+@\S+\.\S+$/.test(donorEmail)) {
        alert('Mohon isi alamat email yang valid.');
        emailInput.focus();
        return;
      }

      const amountNumber = parseInt(donationAmount);
      if (!donationAmount || isNaN(amountNumber) || amountNumber < 10000) {
        alert('Minimal donasi Rp 10.000.');
        amountInput.focus();
        return;
      }

      const formattedAmount = new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
      }).format(amountNumber);

      const displayName = isAnonymous ? 'Donatur Anonim' : donorName;

      alert(`Terima kasih ${displayName}!\n\nDonasi sebesar ${formattedAmount} melalui ${paymentMethod} sedang diproses.\nKami akan mengirimkan konfirmasi ke ${donorEmail}.`);

      // Tutup modal
      const modalElement = document.getElementById('donateModal');
      if (modalElement && typeof bootstrap !== 'undefined') {
        const modalInstance = bootstrap.Modal.getInstance(modalElement);
        if (modalInstance) modalInstance.hide();
      }

      donateForm.reset();
    });
  }

  // -------------------------------------------
  // 7. SMOOTH SCROLL
  // -------------------------------------------
  document.querySelectorAll('a[href^="#"]:not([href="#"]):not([data-bs-toggle])')
    .forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });

})();