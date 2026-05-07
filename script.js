/* ═══════════════════════════════════════════════════════
   JAYVARDHAN SINGH NEGI — PORTFOLIO SCRIPTS
═══════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ─── FADE-IN ON SCROLL ────────────────────────────
  const fadeEls = document.querySelectorAll('.fade-in');

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings inside same parent
        const siblings = entry.target.parentElement.querySelectorAll('.fade-in');
        let delay = 0;
        siblings.forEach((sib, idx) => {
          if (sib === entry.target) delay = idx * 80;
        });
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  fadeEls.forEach(el => fadeObserver.observe(el));


  // ─── ACTIVE NAV LINK ──────────────────────────────
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.classList.add('active');
          }
        });
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(s => navObserver.observe(s));


  // ─── NAV SHADOW ON SCROLL ─────────────────────────
  const nav = document.getElementById('nav');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      nav.style.boxShadow = '0 2px 24px rgba(30,26,64,.09)';
    } else {
      nav.style.boxShadow = 'none';
    }
  }, { passive: true });


  // ─── HAMBURGER MENU ───────────────────────────────
  const hamburger  = document.getElementById('hamburger');
  const navLinksEl = document.getElementById('navLinks');
  const spans      = hamburger.querySelectorAll('span');

  function openMenu() {
    navLinksEl.classList.add('open');
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  }

  function closeMenu() {
    navLinksEl.classList.remove('open');
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  }

  hamburger.addEventListener('click', () => {
    navLinksEl.classList.contains('open') ? closeMenu() : openMenu();
  });

  // Close on link click
  navLinksEl.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target)) closeMenu();
  });


  // ─── SMOOTH SCROLL FOR ANCHOR LINKS ───────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navHeight = nav.offsetHeight;
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 8;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });


  // ─── STAT COUNTER ANIMATION ───────────────────────
  const statBoxes = document.querySelectorAll('.stat-box');
  const statData  = [
    { value: 6,  suffix: '+', label: 'PROJECTS SHIPPED' },
    { value: 3,  suffix: '×', label: 'IEEE + ASH PUBLISHED' },
    { value: 6,  suffix: '+', label: 'CERTIFICATIONS' },
    { value: 10, suffix: '+', label: 'TOOLS MASTERED' },
  ];

  let statsAnimated = false;

  function animateCount(el, target, suffix) {
    let current = 0;
    const step     = Math.max(1, Math.ceil(target / 25));
    const interval = setInterval(() => {
      current = Math.min(current + step, target);
      el.innerHTML = current + '<em>' + suffix + '</em>';
      if (current >= target) clearInterval(interval);
    }, 45);
  }

  const statsEl = document.querySelector('.hero-stats');
  if (statsEl) {
    const statsObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !statsAnimated) {
        statsAnimated = true;
        statBoxes.forEach((box, i) => {
          const numEl = box.querySelector('.stat-num');
          if (numEl && statData[i]) {
            setTimeout(() => {
              animateCount(numEl, statData[i].value, statData[i].suffix);
            }, i * 120);
          }
        });
        statsObserver.disconnect();
      }
    }, { threshold: 0.5 });
    statsObserver.observe(statsEl);
  }


  // ─── SKILL BOX HOVER RIPPLE ───────────────────────
  document.querySelectorAll('.skill-box').forEach(box => {
    box.addEventListener('mouseenter', function () {
      this.querySelector('.skill-dot').style.transform = 'scale(1.6)';
      this.querySelector('.skill-dot').style.transition = 'transform .2s ease';
    });
    box.addEventListener('mouseleave', function () {
      this.querySelector('.skill-dot').style.transform = 'scale(1)';
    });
  });


  // ─── YEAR IN FOOTER ───────────────────────────────
  const footerYear = document.querySelector('.footer span:first-child');
  if (footerYear) {
    const yr = new Date().getFullYear();
    footerYear.textContent = `JAYVARDHAN SINGH NEGI · ${yr}`;
  }

});
