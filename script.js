document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-drawer .btn');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const toastEl = document.getElementById('toast');
  const currentYearEl = document.getElementById('currentYear');

  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  // Mobile Menu Toggle
  function setDrawerOpen(isOpen) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.hidden = !isOpen;
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const currentlyExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!currentlyExpanded);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });
  }

  // Navbar Scroll State + Scroll Spy
  function updateActiveNav() {
    const scrollY = window.scrollY;
    if (navbar) {
      navbar.classList.toggle('navbar--scrolled', scrollY > 18);
    }

    let currentId = 'home';
    sections.forEach((section) => {
      const top = section.offsetTop - 130;
      if (scrollY >= top) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // Scroll Reveal Animations
  const revealItems = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  // Subtle Role Rotation in Hero
  const typedRoleEl = document.getElementById('typedRole');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const roles = [
    'Software Developer & Problem Solver',
    'Modern Web & UI Builder',
    'CS & Engineering Enthusiast',
  ];
  let roleIndex = 0;

  if (typedRoleEl && !prefersReducedMotion) {
    setInterval(() => {
      roleIndex = (roleIndex + 1) % roles.length;
      typedRoleEl.textContent = roles[roleIndex];
    }, 3400);
  }

  // Project Category Filtering
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((button) => button.classList.remove('active'));
      btn.classList.add('active');

      projectCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(/\s+/).filter(Boolean);
        const shouldShow = filter === 'all' || categories.includes(filter);
        card.hidden = !shouldShow;
      });
    });
  });

  // Clipboard Helpers
  async function copyText(text, successMessage) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMessage);
    } catch {
      const helper = document.createElement('textarea');
      helper.value = text;
      helper.setAttribute('readonly', '');
      helper.style.position = 'absolute';
      helper.style.left = '-9999px';
      document.body.appendChild(helper);
      helper.select();
      document.execCommand('copy');
      document.body.removeChild(helper);
      showToast(successMessage);
    }
  }

  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const emailTextEl = document.getElementById('emailText');
  if (copyEmailBtn && emailTextEl) {
    copyEmailBtn.addEventListener('click', () => {
      copyText(emailTextEl.textContent.trim(), 'Email address copied to clipboard.');
    });
  }

  const copyProfileSummaryBtn = document.getElementById('copyProfileSummaryBtn');
  if (copyProfileSummaryBtn) {
    copyProfileSummaryBtn.addEventListener('click', () => {
      const summary =
        'Muhammad Rayyan — Undergraduate Student at NUST Balochistan Campus (NBC), Quetta. Focused on Software Engineering, Algorithms, and Modern Web Development.';
      copyText(summary, 'Profile summary copied to clipboard.');
    });
  }

  // Contact Form Handling
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const subject = document.getElementById('senderSubject').value.trim();
      const message = document.getElementById('senderMessage').value.trim();

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      formFeedback.className = 'form-feedback';

      if (!name || !email || !subject || !message) {
        formFeedback.textContent = 'Please fill in all fields before sending.';
        formFeedback.classList.add('form-feedback--error');
        return;
      }

      if (!emailValid) {
        formFeedback.textContent = 'Please enter a valid email address.';
        formFeedback.classList.add('form-feedback--error');
        return;
      }

      formFeedback.textContent = `Thanks, ${name}! Your message has been prepared for Muhammad Rayyan.`;
      formFeedback.classList.add('form-feedback--success');
      showToast('Message validated and ready.');
      contactForm.reset();
    });
  }
});
