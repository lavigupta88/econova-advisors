/* ============================================================
   EcoNova Advisors — Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Navbar Scroll Behavior ---- */
  const header = document.getElementById('main-header');
  const scrollThreshold = 60;

  function handleScroll() {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('navbar--scrolled');
      header.classList.remove('navbar--transparent');
    } else {
      header.classList.remove('navbar--scrolled');
      header.classList.add('navbar--transparent');
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();


  /* ---- Mobile Drawer ---- */
  const hamburger = document.getElementById('hamburger-btn');
  const drawer = document.getElementById('mobile-drawer');
  const drawerOverlay = document.getElementById('drawer-overlay');
  const drawerClose = document.getElementById('drawer-close');
  const drawerLinks = drawer.querySelectorAll('.drawer__link, .drawer__cta');

  function openDrawer() {
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    hamburger.classList.add('is-active');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    hamburger.classList.remove('is-active');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    drawer.classList.contains('is-open') ? closeDrawer() : openDrawer();
  });
  drawerOverlay.addEventListener('click', closeDrawer);
  drawerClose.addEventListener('click', closeDrawer);
  drawerLinks.forEach(link => link.addEventListener('click', closeDrawer));


  /* ---- Smooth scroll for nav links ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
          top: elementPosition - headerOffset,
          behavior: 'smooth'
        });
      }
    });
  });


  /* ---- Accordion (Additional Services) ---- */
  const accTrigger = document.getElementById('spec-services-trigger');
  const accPanel = document.getElementById('spec-services-panel');

  if (accTrigger && accPanel) {
    accTrigger.addEventListener('click', () => {
      const isExpanded = accTrigger.getAttribute('aria-expanded') === 'true';
      accTrigger.setAttribute('aria-expanded', !isExpanded);
      accPanel.setAttribute('aria-hidden', isExpanded);

      if (!isExpanded) {
        accPanel.style.maxHeight = accPanel.scrollHeight + 'px';
      } else {
        accPanel.style.maxHeight = '0';
      }
    });
  }


  /* ---- Tabs (Accreditation Documentation Support) ---- */
  const accredTabButtons = document.querySelectorAll('.accred-tabs__btn');
  const accredTabPanels = document.querySelectorAll('.accred-tabs__panel');

  accredTabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('aria-controls');

      accredTabButtons.forEach(otherBtn => {
        otherBtn.classList.remove('is-active');
        otherBtn.setAttribute('aria-selected', 'false');
      });

      accredTabPanels.forEach(panel => {
        const isTarget = panel.id === targetId;
        panel.classList.toggle('is-active', isTarget);
        panel.hidden = !isTarget;
      });

      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
    });
  });


  /* ---- FAQ Accordions ---- */
  document.querySelectorAll('.faq__trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      const panel = trigger.nextElementSibling;

      // Close all other FAQs
      document.querySelectorAll('.faq__trigger').forEach(otherTrigger => {
        if (otherTrigger !== trigger) {
          otherTrigger.setAttribute('aria-expanded', 'false');
          const otherPanel = otherTrigger.nextElementSibling;
          if (otherPanel) {
            otherPanel.style.maxHeight = '0';
            otherPanel.setAttribute('aria-hidden', 'true');
          }
        }
      });

      trigger.setAttribute('aria-expanded', !isExpanded);
      if (panel) {
        panel.setAttribute('aria-hidden', isExpanded);
        if (!isExpanded) {
          panel.style.maxHeight = panel.scrollHeight + 'px';
        } else {
          panel.style.maxHeight = '0';
        }
      }
    });
  });


  /* ---- Scroll-triggered fade-in animations ---- */
  const fadeEls = document.querySelectorAll('.fade-in');
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1
  };

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeEls.forEach(el => fadeObserver.observe(el));


  /* ---- Contact Form ---- */
  const form = document.getElementById('inquiry-form');
  const formSuccess = document.getElementById('form-success');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Basic validation
      const fullName = form.querySelector('#full-name');
      const email = form.querySelector('#email-address');
      const service = form.querySelector('#service-required');

      let valid = true;

      [fullName, email, service].forEach(field => {
        if (!field.value.trim()) {
          field.style.borderColor = '#c0392b';
          valid = false;
        } else {
          field.style.borderColor = '';
        }
      });

      // Email format check
      if (email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        email.style.borderColor = '#c0392b';
        valid = false;
      }

      if (valid) {
        form.reset();
        formSuccess.style.display = 'flex';
        setTimeout(() => {
          formSuccess.style.display = 'none';
        }, 5000);
      }
    });
  }

});
