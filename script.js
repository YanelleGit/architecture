    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- Scroll-reveal ---------- */
    var revealEls = document.querySelectorAll('[data-reveal]');
    if ('IntersectionObserver' in window && !prefersReducedMotion) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    }

    /* ---------- Masterpieces continuous carousel ---------- */
    new Swiper('.full-width-carousel', {
      loop: true,
      slidesPerView: 'auto',
      spaceBetween: 30,
      speed: 6000,
      autoplay: {
        delay: 0,
        disableOnInteraction: false
      }
    });

    /* ---------- Estate coverflow carousel ---------- */
    new Swiper('.coverflow-slider', {
      effect: 'coverflow',
      grabCursor: true,
      centeredSlides: true,
      slidesPerView: 'auto',
      loop: true,
      coverflowEffect: {
        rotate: 0,
        stretch: 0,
        depth: 100,
        modifier: 2.5,
        slideShadows: false
      },
      navigation: {
        addIcons: false,
        nextEl: '.next-btn',
        prevEl: '.prev-btn'
      }
    });

    /* ---------- Soft smooth scroll (Lenis) ---------- */
    var lenisInstance = null;
    if (!prefersReducedMotion && window.Lenis) {
      lenisInstance = new Lenis({
        duration: 1.15,
        easing: function (t) { return 1 - Math.pow(1 - t, 3); }, // ease-out cubic: soft deceleration
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.1
      });
      function raf(time) {
        lenisInstance.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }

    /* ---------- Back to top ---------- */
    var backToTopBtn = document.getElementById('backToTop');
    function toggleBackToTop() {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('is-visible');
      } else {
        backToTopBtn.classList.remove('is-visible');
      }
    }
    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    toggleBackToTop();

    backToTopBtn.addEventListener('click', function () {
      if (lenisInstance) {
        lenisInstance.scrollTo(0, { duration: 1.2 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });

    /* ---------- Contact form: opens the visitor's email app with the message filled in ---------- */
    document.querySelector('.contact-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(this);
      location.href = 'mailto:Tmianelle@gmail.com?subject=' + encodeURIComponent('Website inquiry from ' + d.get('name')) +
        '&body=' + encodeURIComponent(d.get('message') + '\n\nFrom: ' + d.get('name') + ' (' + d.get('email') + ')');
    });
