/**
 * Ultra-Professional Portfolio Main JavaScript for Prabhunath
 * BCA 2nd Year @ Maharishi University of Information Technology, Lucknow
 * Aspiring Full Stack Developer & Data Analytics Enthusiast
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Theme Switcher (Dark / Light)
  const themeToggleBtn = document.getElementById('theme-toggle');
  const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
  const currentTheme = localStorage.getItem('theme') || (prefersDarkScheme.matches ? 'dark' : 'dark');

  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeIcon(currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      updateThemeIcon(newTheme);
      showToast(`Switched to ${newTheme === 'dark' ? 'Dark' : 'Light'} Mode`, 'info');
    });
  }

  function updateThemeIcon(theme) {
    if (!themeToggleBtn) return;
    const icon = themeToggleBtn.querySelector('i');
    if (icon) {
      if (theme === 'light') {
        icon.className = 'fa-solid fa-moon';
      } else {
        icon.className = 'fa-solid fa-sun';
      }
    }
  }

  // 2. Typewriter Effect
  const typedTarget = document.querySelector('.typed-text');
  if (typedTarget) {
    const roles = [
      'an Aspiring Full Stack Developer',
      'a BCA 2nd Year Student @ MUIT Lucknow',
      'a Data Analytics Enthusiast',
      'a Java & C Programmer',
      'a DSA & DBMS Problem Solver'
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        typedTarget.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 45;
      } else {
        typedTarget.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 95;
      }

      if (!isDeleting && charIndex === currentRole.length) {
        typingSpeed = 1900; // Pause at end of word
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 400; // Pause before typing new word
      }

      setTimeout(typeEffect, typingSpeed);
    }
    typeEffect();
  }

  // 3. Navbar Scroll Effect & Scrollspy
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const scrollTopBtn = document.getElementById('scroll-top-btn');

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    // Sticky nav effect
    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll-to-top button visibility
    if (scrollTopBtn) {
      if (scrollY > 400) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    }

    // Active link highlighting (Scrollspy)
    sections.forEach((current) => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 4. Mobile Navigation Drawer
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      navMenu.classList.toggle('open');
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navMenu.classList.remove('open');
      });
    });
  }

  // 5. Stat Counter Animation
  const statsSection = document.querySelector('.stats-bar');
  const statNumbers = document.querySelectorAll('.stat-number');
  let startedCounting = false;

  if (statsSection && statNumbers.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !startedCounting) {
          startedCounting = true;
          statNumbers.forEach((stat) => {
            const target = parseFloat(stat.getAttribute('data-target'));
            const isDecimal = target % 1 !== 0;
            const duration = 1800;
            const startTime = performance.now();

            function updateCounter(currentTime) {
              const elapsed = currentTime - startTime;
              const progress = Math.min(elapsed / duration, 1);
              // EaseOutQuad
              const easeProgress = 1 - (1 - progress) * (1 - progress);
              const currentVal = easeProgress * target;

              if (isDecimal) {
                stat.textContent = currentVal.toFixed(1);
              } else {
                stat.textContent = Math.floor(currentVal);
              }

              if (progress < 1) {
                requestAnimationFrame(updateCounter);
              } else {
                stat.textContent = isDecimal ? target.toFixed(1) : target;
              }
            }

            requestAnimationFrame(updateCounter);
          });
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(statsSection);
  }

  // 6. Skill Progress Bars Animation on Scroll
  const skillsSection = document.getElementById('skills');
  const skillFills = document.querySelectorAll('.skill-progress-fill');

  if (skillsSection && skillFills.length > 0) {
    const skillObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          skillFills.forEach((fill) => {
            const width = fill.getAttribute('data-width');
            fill.style.width = width + '%';
          });
        }
      },
      { threshold: 0.2 }
    );
    skillObserver.observe(skillsSection);
  }

  // 7. Skills Categorization Tabs
  const skillTabs = document.querySelectorAll('.skills-tabs .tab-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  skillTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      skillTabs.forEach((btn) => btn.classList.remove('active'));
      tab.classList.add('active');

      const category = tab.getAttribute('data-category');

      skillCards.forEach((card) => {
        const cardCat = card.getAttribute('data-category');
        if (category === 'all' || cardCat === category) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 40);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });

  // 8. Projects Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      projectCards.forEach((card) => {
        const cardCat = card.getAttribute('data-category');
        if (filterVal === 'all' || cardCat.includes(filterVal)) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 30);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });

  // 9. Interactive Project Details Modal System
  const modalOverlay = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalBody = document.getElementById('modal-body-content');
  const projectDetailBtns = document.querySelectorAll('.view-project-btn');

  const projectData = {
    'ai-saas': {
      title: 'EduTrack — Student Management & Analytics Portal',
      category: 'Full Stack Web & Relational DBMS',
      image: 'assets/images/project1.jpg',
      badge: 'Academic Project',
      description: 'EduTrack is a full-stack student information and grading system designed to streamline student registration, course allocations, attendance tracking, and semester GPA analytics calculation using relational SQL database schemas.',
      technologies: ['Java', 'DBMS / SQL', 'JavaScript', 'HTML5', 'CSS3', 'REST APIs'],
      metrics: [
        { label: 'Relational Integrity', value: '100%' },
        { label: 'Query Execution', value: '<45ms' },
        { label: 'Student Records', value: '1,000+' }
      ],
      features: [
        'Complete CRUD operations for student records, enrollment, and marks',
        'Relational SQL database normalization (3NF) preventing redundancy',
        'Attendance calculation engine with low-attendance warnings',
        'Automated GPA and academic performance report generation'
      ],
      demoUrl: '#',
      githubUrl: 'https://github.com/prabhunath325789-sketch'
    },
    'ecommerce': {
      title: 'DataPulse — Interactive Sales & Business Analytics',
      category: 'Data Analytics & Visualization',
      image: 'assets/images/project2.jpg',
      badge: 'Analytics Project',
      description: 'An interactive analytics web dashboard engineered to visualize commercial metrics, sales growth patterns, and regional customer distributions. Equipped with dynamic filters, statistical KPI charts, and CSV data exploration.',
      technologies: ['JavaScript', 'Chart.js', 'Data Analytics', 'HTML5', 'CSS3', 'SQL'],
      metrics: [
        { label: 'Interactive Charts', value: '6+' },
        { label: 'Filter Dimensions', value: '8 Fields' },
        { label: 'Data Processing', value: 'Real-time' }
      ],
      features: [
        'Interactive bar, line, and doughnut charts for sales trends',
        'Dynamic multi-condition filtering by date range, category, and revenue',
        'Aggregated statistical summaries (Mean, Totals, Growth %)',
        'Responsive layout optimized for desktops, tablets, and mobile'
      ],
      demoUrl: '#',
      githubUrl: 'https://github.com/prabhunath325789-sketch'
    },
    'fintech': {
      title: 'AlgoVision — Interactive DSA & Algorithm Visualizer',
      category: 'Data Structures & Algorithms',
      image: 'assets/images/project3.jpg',
      badge: 'Computer Science Tool',
      description: 'AlgoVision is an educational interactive visualizer demonstrating fundamental Data Structures and Algorithms with step-by-step animations. Implements Sorting (Merge, Quick, Bubble), Binary Search Trees, and Stack/Queue execution.',
      technologies: ['Java Logic', 'C Algorithms', 'JavaScript', 'HTML5 Canvas', 'CSS3'],
      metrics: [
        { label: 'Algorithms Covered', value: '12+' },
        { label: 'Speed Control', value: 'Adjustable' },
        { label: 'Step Accuracy', value: '100%' }
      ],
      features: [
        'Visual step-by-step execution for Bubble, Insertion, Quick, and Merge Sort',
        'Binary Search Tree insertion and traversal (Inorder, Preorder, Postorder)',
        'Real-time comparison counter and element swap indicators',
        'Time and space complexity cheat sheet breakdown'
      ],
      demoUrl: '#',
      githubUrl: 'https://github.com/prabhunath325789-sketch'
    }
  };

  projectDetailBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projectId = btn.getAttribute('data-project');
      const data = projectData[projectId];

      if (data && modalOverlay && modalBody) {
        modalBody.innerHTML = `
          <div style="margin-bottom: 1.5rem;">
            <span class="project-badge" style="position: static; margin-bottom: 0.8rem; display: inline-block;">${data.badge}</span>
            <h2 style="font-size: 1.85rem; margin-bottom: 0.5rem;">${data.title}</h2>
            <p style="color: var(--text-muted); font-size: 0.95rem;">${data.category}</p>
          </div>
          <div style="border-radius: var(--radius-md); overflow: hidden; margin-bottom: 1.5rem; aspect-ratio: 16/9;">
            <img src="${data.image}" alt="${data.title}" style="width: 100%; height: 100%; object-fit: cover;">
          </div>
          <p style="color: var(--text-muted); line-height: 1.7; margin-bottom: 1.5rem;">${data.description}</p>
          
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1.75rem;">
            ${data.metrics
              .map(
                (m) => `
              <div style="background: var(--bg-card); padding: 1rem; border-radius: var(--radius-md); border: 1px solid var(--border-subtle); text-align: center;">
                <div style="font-size: 1.4rem; font-weight: 800; color: var(--primary);">${m.value}</div>
                <div style="font-size: 0.78rem; color: var(--text-dim); margin-top: 0.2rem;">${m.label}</div>
              </div>
            `
              )
              .join('')}
          </div>

          <h3 style="font-size: 1.15rem; margin-bottom: 0.85rem;">Key Project Highlights</h3>
          <ul style="margin-bottom: 1.5rem; display: flex; flex-direction: column; gap: 0.5rem;">
            ${data.features
              .map(
                (f) => `
              <li style="display: flex; align-items: center; gap: 0.65rem; color: var(--text-muted); font-size: 0.92rem;">
                <i class="fa-solid fa-circle-check" style="color: var(--accent-emerald);"></i>
                <span>${f}</span>
              </li>
            `
              )
              .join('')}
          </ul>

          <h3 style="font-size: 1.15rem; margin-bottom: 0.85rem;">Technologies Used</h3>
          <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 2rem;">
            ${data.technologies
              .map(
                (t) => `
              <span class="project-tag">${t}</span>
            `
              )
              .join('')}
          </div>

          <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
            <a href="${data.demoUrl}" target="_blank" class="btn btn-primary btn-sm">
              <i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo Preview
            </a>
            <a href="${data.githubUrl}" target="_blank" class="btn btn-secondary btn-sm">
              <i class="fa-brands fa-github"></i> View GitHub Repo
            </a>
          </div>
        `;

        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  if (modalCloseBtn && modalOverlay) {
    modalCloseBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
        closeModal();
      }
    });
  }

  function closeModal() {
    if (modalOverlay) {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  // 10. Resume / CV Preview Modal
  const cvBtn = document.getElementById('view-cv-btn');
  const cvHeroBtn = document.getElementById('hero-cv-btn');
  const cvModal = document.getElementById('cv-modal');
  const cvCloseBtn = document.getElementById('cv-close-btn');

  function openCvModal(e) {
    if (e) e.preventDefault();
    if (cvModal) {
      cvModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeCvModal() {
    if (cvModal) {
      cvModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (cvBtn) cvBtn.addEventListener('click', openCvModal);
  if (cvHeroBtn) cvHeroBtn.addEventListener('click', openCvModal);
  if (cvCloseBtn) cvCloseBtn.addEventListener('click', closeCvModal);
  if (cvModal) {
    cvModal.addEventListener('click', (e) => {
      if (e.target === cvModal) closeCvModal();
    });
  }

  // CV Download Trigger
  const downloadCvBtn = document.getElementById('download-cv-action');
  if (downloadCvBtn) {
    downloadCvBtn.addEventListener('click', () => {
      showToast('Downloading Prabhunath_Resume.pdf...', 'success');
      setTimeout(() => {
        window.print();
      }, 500);
    });
  }

  // 11. Testimonials Slider Carousel
  const track = document.getElementById('testimonials-track');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  const dotsContainer = document.getElementById('slider-dots');
  const slides = document.querySelectorAll('.testimonial-card');
  let currentSlide = 0;
  let autoSlideTimer = null;

  if (track && slides.length > 0) {
    slides.forEach((_, idx) => {
      const dot = document.createElement('div');
      dot.className = `slider-dot ${idx === 0 ? 'active' : ''}`;
      dot.addEventListener('click', () => goToSlide(idx));
      dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll('.slider-dot');

    function updateSlider() {
      track.style.transform = `translateX(-${currentSlide * 100}%)`;
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentSlide);
      });
    }

    function goToSlide(index) {
      currentSlide = (index + slides.length) % slides.length;
      updateSlider();
      resetAutoSlide();
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));
    }
    if (prevBtn) {
      prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
    }

    function startAutoSlide() {
      autoSlideTimer = setInterval(() => {
        goToSlide(currentSlide + 1);
      }, 6000);
    }

    function resetAutoSlide() {
      clearInterval(autoSlideTimer);
      startAutoSlide();
    }

    startAutoSlide();

    // Pause on hover
    track.addEventListener('mouseenter', () => clearInterval(autoSlideTimer));
    track.addEventListener('mouseleave', () => startAutoSlide());
  }

  // 12. Interactive Contact Form with Validation
  const contactForm = document.getElementById('portfolio-contact-form');
  const submitBtn = document.getElementById('submit-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      const messageInput = document.getElementById('contact-message');

      // Validation
      if (!nameInput.value.trim()) {
        showToast('Please enter your name', 'warning');
        nameInput.focus();
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailInput.value.trim())) {
        showToast('Please enter a valid email address', 'warning');
        emailInput.focus();
        return;
      }

      if (!messageInput.value.trim()) {
        showToast('Please enter a brief message', 'warning');
        messageInput.focus();
        return;
      }

      // Simulate sending
      if (submitBtn) {
        submitBtn.disabled = true;
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Sending message...`;

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
          contactForm.reset();
          showToast('Thank you! Your message has been sent to Prabhunath.', 'success');
        }, 1200);
      }
    });
  }

  // 13. Copy to Clipboard (Email & Phone)
  const copyBtns = document.querySelectorAll('.copy-trigger');
  copyBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (navigator.clipboard && textToCopy) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast(`Copied "${textToCopy}" to clipboard!`, 'success');
        });
      }
    });
  });

  // 14. Live Clock in Footer
  const clockElement = document.getElementById('live-clock');
  if (clockElement) {
    function updateClock() {
      const now = new Date();
      clockElement.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }
    updateClock();
    setInterval(updateClock, 1000);
  }

  // 15. Toast Notification Utility
  function showToast(message, type = 'info') {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';

    let icon = 'fa-info-circle';
    let iconColor = 'var(--primary)';
    if (type === 'success') {
      icon = 'fa-circle-check';
      iconColor = 'var(--accent-emerald)';
    } else if (type === 'warning') {
      icon = 'fa-triangle-exclamation';
      iconColor = 'var(--accent-amber)';
    }

    toast.innerHTML = `<i class="fa-solid ${icon}" style="color: ${iconColor};"></i> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }
});
