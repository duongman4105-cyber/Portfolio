(function() {
  "use strict";

  // Preloader
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  // Scroll Top
  const scrollTop = document.querySelector('.scroll-top');
  if (scrollTop) {
    const togglescrollTop = () => {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
    window.addEventListener('load', togglescrollTop);
    document.addEventListener('scroll', togglescrollTop);
    scrollTop.addEventListener('click', window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // Mobile Nav
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');
  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }
  // Hide mobile nav on same-page/hash links
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });
  });

  // AOS Animation
  function aosInit() {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        mirror: false
      });
    }
  }
  window.addEventListener('load', aosInit);

  // GLightbox
  if (typeof GLightbox !== 'undefined') {
    const glightbox = GLightbox({
      selector: '.glightbox'
    });
  }

  // --- 3D HERO SLIDER LOGIC ---
  const hero3d = document.getElementById('hero3d');
  if (hero3d) {
    const slides = hero3d.querySelectorAll('.slide');
    const dotsContainer = document.getElementById('heroDots');
    const prevBtn = hero3d.querySelector('.prev');
    const nextBtn = hero3d.querySelector('.next');
    let currentIndex = 0;
    let autoPlayInterval;

    // Create dots
    slides.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.ariaLabel = `Slide ${index + 1}`;
      dot.addEventListener('click', () => goToSlide(index));
      if(dotsContainer) dotsContainer.appendChild(dot);
    });
    const dots = dotsContainer ? dotsContainer.querySelectorAll('button') : [];

    function updateSlides() {
      slides.forEach((slide, index) => {
        slide.classList.remove('active');
        if(dots[index]) dots[index].classList.remove('active');
        
        if (index === currentIndex) {
          slide.classList.add('active');
          if(dots[index]) dots[index].classList.add('active');
        }
      });
    }

    function goToSlide(index) {
      currentIndex = (index + slides.length) % slides.length;
      updateSlides();
      resetAutoPlay();
    }

    function nextSlide() {
      goToSlide(currentIndex + 1);
    }

    function prevSlide() {
      goToSlide(currentIndex - 1);
    }

    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);

    function startAutoPlay() {
      autoPlayInterval = setInterval(nextSlide, 4000);
    }

    function resetAutoPlay() {
      clearInterval(autoPlayInterval);
      startAutoPlay();
    }

    // Initialize
    if(slides.length > 0) {
        slides[0].classList.add('active');
        if(dots.length > 0) dots[0].classList.add('active');
        startAutoPlay();
    }
  }

  // --- 3D TILT EFFECT (Mouse Move) ---
  const tiltElements = document.querySelectorAll('.tilt-3d');
  
  tiltElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left; 
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      // Rotate max 15 deg
      const rotateX = ((y - centerY) / centerY) * -15; 
      const rotateY = ((x - centerX) / centerX) * 15;

      el.classList.remove('reset-tilt');
      el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    });

    el.addEventListener('mouseleave', () => {
      el.classList.add('reset-tilt');
      el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
  });

  // --- SPOTLIGHT EFFECT ON CARDS ---
  const cards = document.querySelectorAll('.card-form, .skill-card, .project-card, .method-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // Skills Progress Bar Animation
  const progressBars = document.querySelectorAll('.bar');
  if (progressBars.length > 0) {
      const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
              if (entry.isIntersecting) {
                  const bar = entry.target;
                  const target = bar.getAttribute('data-target');
                  if (target) {
                      bar.style.width = target + '%';
                      const row = bar.closest('.prog-row');
                      if(row) {
                          const pct = row.querySelector('.pct');
                          if(pct) pct.innerText = target + '%';
                      }
                  }
                  observer.unobserve(bar);
              }
          });
      }, { threshold: 0.5 });

      progressBars.forEach(bar => observer.observe(bar));
  }

})();