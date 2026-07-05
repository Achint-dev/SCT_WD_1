// Wait until DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {

  // --- Theme Toggle (Dark / Light Mode) ---
  const themeToggleBtn = document.getElementById('theme-toggle');
  
  // Check user's preferred theme from localStorage
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.setAttribute('data-theme', 'dark');
  } else {
    document.body.removeAttribute('data-theme');
  }

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.body.getAttribute('data-theme');
    if (currentTheme === 'dark') {
      document.body.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
    } else {
      document.body.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    }
  });

  // --- Mobile Hamburger Menu ---
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Toggle Menu
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close menu when clicking any nav link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  // --- Scroll Effects (Navbar Background & Back-to-Top Button) ---
  const navbar = document.getElementById('navbar');
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;

    // Navbar coloration change on scroll
    if (scrollPosition > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Toggle Back-to-Top Button
    if (scrollPosition > 300) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }

    // Run active navigation spy and scroll reveal on scroll
    spyNavigation();
    revealSections();
  });

  // Scroll back to top on click
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // --- Active Navigation Highlight (Scroll Spy) ---
  const sections = document.querySelectorAll('section');

  function spyNavigation() {
    const scrollPosition = window.scrollY;
    const navbarHeight = navbar.offsetHeight;

    sections.forEach(section => {
      const sectionTop = section.offsetTop - navbarHeight - 10;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  // --- Scroll Reveal Animations ---
  const revealElements = document.querySelectorAll('.scroll-reveal');

  function revealSections() {
    const triggerBottom = window.innerHeight * 0.85;

    revealElements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;

      if (elementTop < triggerBottom) {
        element.classList.add('revealed');
      }
    });
  }

  // Run reveal on initial load
  revealSections();

  // --- Portfolio Filtering ---
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Remove active class from all buttons
      filterButtons.forEach(btn => btn.classList.remove('active'));
      // Add active class to clicked button
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      portfolioItems.forEach(item => {
        if (filterValue === 'all') {
          item.style.display = 'block';
        } else {
          if (item.classList.contains(filterValue)) {
            item.style.display = 'block';
          } else {
            item.style.display = 'none';
          }
        }
      });
    });
  });

  // --- Contact Form Validation ---
  const contactForm = document.getElementById('contact-form');
  const userName = document.getElementById('user-name');
  const userEmail = document.getElementById('user-email');
  const userMessage = document.getElementById('user-message');
  const formStatus = document.getElementById('form-status');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isFormValid = true;

    // Reset status and validation states
    formStatus.textContent = '';
    formStatus.className = 'form-status';
    document.querySelectorAll('.form-group').forEach(group => group.classList.remove('invalid'));

    // Validate Name
    if (userName.value.trim() === '') {
      userName.parentElement.classList.add('invalid');
      isFormValid = false;
    }

    // Validate Email
    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (!emailPattern.test(userEmail.value.trim())) {
      userEmail.parentElement.classList.add('invalid');
      isFormValid = false;
    }

    // Validate Message
    if (userMessage.value.trim() === '') {
      userMessage.parentElement.classList.add('invalid');
      isFormValid = false;
    }

    // Submit Simulation
    if (isFormValid) {
      formStatus.textContent = 'Sending message...';
      formStatus.classList.add('info');

      // Simulate API post response
      setTimeout(() => {
        formStatus.textContent = 'Thank you! Your message was sent successfully.';
        formStatus.classList.remove('info');
        formStatus.classList.add('success');
        contactForm.reset();
      }, 1500);
    } else {
      formStatus.textContent = 'Please correct the errors in the form.';
      formStatus.classList.add('error');
    }
  });
});
