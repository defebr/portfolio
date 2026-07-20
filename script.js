document.addEventListener('DOMContentLoaded', () => {

  /* =====================================================
     1. NAV: latar belakang solid saat scroll + toggle mobile
  ===================================================== */
  const topnav = document.getElementById('topnav');
  const navBurger = document.getElementById('navBurger');
  const navLinksWrap = document.getElementById('navLinks');

  const onScrollNav = () => {
    topnav.classList.toggle('scrolled', window.scrollY > 30);
  };
  onScrollNav();
  window.addEventListener('scroll', onScrollNav, { passive: true });

  navBurger.addEventListener('click', () => {
    navLinksWrap.classList.toggle('open');
  });

  /* =====================================================
     2. NAV SLIDER: indikator yang meluncur ke link aktif
  ===================================================== */
  const navIndicator = document.getElementById('navIndicator');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  function moveIndicatorTo(link){
    if (!link) return;
    navIndicator.style.width = link.offsetWidth + 'px';
    navIndicator.style.left = link.offsetLeft + 'px';
  }

  // posisi awal
  moveIndicatorTo(navLinks[0]);

  // saat hover, slider mengikuti sementara
  navLinks.forEach(link => {
    link.addEventListener('mouseenter', () => moveIndicatorTo(link));
  });
  navLinksWrap.addEventListener('mouseleave', () => {
    const active = document.querySelector('.nav-link.active');
    moveIndicatorTo(active);
  });

  // klik langsung set aktif (juga dibantu IntersectionObserver di bawah)
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      moveIndicatorTo(link);
      navLinksWrap.classList.remove('open');
    });
  });

  /* =====================================================
     3. AKTIFKAN LINK NAV SESUAI SECTION YANG TERLIHAT
  ===================================================== */
  const sections = document.querySelectorAll('section[id]');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        const id = entry.target.getAttribute('id');
        const matchingLink = navLinks.find(l => l.dataset.section === id);
        navLinks.forEach(l => l.classList.remove('active'));
        if (matchingLink){
          matchingLink.classList.add('active');
          moveIndicatorTo(matchingLink);
        }
      }
    });
  }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });

  sections.forEach(sec => sectionObserver.observe(sec));

  // Reposisi indikator saat ukuran layar berubah
  window.addEventListener('resize', () => {
    const active = document.querySelector('.nav-link.active');
    moveIndicatorTo(active);
  });

  /* =====================================================
     4. PARALLAX HEADER — lapisan dekoratif bereaksi ke scroll
  ===================================================== */
  const parallaxItems = document.querySelectorAll('#parallaxField [data-speed]');
  const hero = document.querySelector('.hero');

  function updateScrollParallax(){
    const scrollY = window.scrollY;
    if (scrollY > window.innerHeight * 1.2) return; // hemat kalkulasi di luar hero
    parallaxItems.forEach(item => {
      const speed = parseFloat(item.dataset.speed);
      item.style.transform = `translateY(${scrollY * speed}px)`;
    });
  }
  window.addEventListener('scroll', updateScrollParallax, { passive: true });
  updateScrollParallax();

  /* =====================================================
     5. PARALLAX FOTO PROFIL — mengikuti gerakan kursor
  ===================================================== */
  const photoWrap = document.getElementById('photoWrap');

  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches){
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;   // -0.5 -> 0.5
      const relY = (e.clientY - rect.top) / rect.height - 0.5;

      photoWrap.style.transform =
        `translate(${relX * 18}px, ${relY * 18}px) rotate(${relX * 4}deg)`;
    });

    hero.addEventListener('mouseleave', () => {
      photoWrap.style.transform = 'translate(0,0) rotate(0deg)';
    });
  }

  /* =====================================================
     6. REVEAL ON SCROLL — elemen muncul halus saat terlihat
  ===================================================== */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => revealObserver.observe(el));

});
