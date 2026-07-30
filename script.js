// LR Web Agency — script.js
// JS separato dall'HTML e caricato con "defer" per non bloccare il parsing della pagina
// (vedi Basi Tecniche: "JavaScript Non-Blocking").

document.addEventListener('DOMContentLoaded', function () {

  /* ----------------------------------------------------------
     Reveal on scroll
  ---------------------------------------------------------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* ----------------------------------------------------------
     Form demo (solo lato client: da collegare a un vero servizio
     di invio, es. un endpoint proprio, Formspree o EmailJS, per l'uso in produzione).
  ---------------------------------------------------------- */
  const demoForm = document.getElementById('demoSiteForm');
  const formSuccess = document.getElementById('formSuccess');
  if (demoForm) {
    demoForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = demoForm.querySelector('.form-submit');
      btn.disabled = true;
      btn.textContent = 'Invio in corso…';
      setTimeout(() => {
        formSuccess.classList.add('show');
        demoForm.reset();
        btn.disabled = false;
        btn.textContent = "Crea la mia bozza di sito →";
      }, 700);
    });
  }

  /* ----------------------------------------------------------
     Video hero: partenza scaglionata + loop + overlay a schermo intero
  ---------------------------------------------------------- */
  const heroVideos = document.querySelectorAll('.hero-video');
  const overlay = document.getElementById('videoOverlay');
  const overlayPlayer = document.getElementById('videoOverlayPlayer');
  const overlayClose = document.getElementById('videoOverlayClose');

  // Ogni video parte in loop 5 secondi dopo il caricamento della pagina,
  // tranne l'ultimo (hv3) che parte dopo 15 secondi.
  heroVideos.forEach((wrapper) => {
    const video = wrapper.querySelector('video');
    if (!video) return;

    const delay = wrapper.classList.contains('hv3') ? 15000 : 5000;

    setTimeout(() => {
      video.play().catch(() => {
        // Autoplay bloccato dal browser: verrà comunque avviato al primo click/tap.
      });
    }, delay);

    // Click/tap: apre il video in overlay a schermo intero con sfondo blurrato
    const openOverlay = () => {
      if (!overlay || !overlayPlayer) return;
      overlayPlayer.src = wrapper.dataset.videoSrc;
      overlay.classList.add('open');
      overlayPlayer.currentTime = 0;
      overlayPlayer.muted = false;
      overlayPlayer.play().catch(() => {});
      document.body.style.overflow = 'hidden';
    };

    wrapper.addEventListener('click', openOverlay);
    wrapper.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openOverlay();
      }
    });
  });

  function closeOverlay() {
    if (!overlay || !overlayPlayer) return;
    overlay.classList.remove('open');
    overlayPlayer.pause();
    overlayPlayer.removeAttribute('src');
    overlayPlayer.load();
    document.body.style.overflow = '';
  }

  if (overlayClose) overlayClose.addEventListener('click', closeOverlay);
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeOverlay();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeOverlay();
  });

});
