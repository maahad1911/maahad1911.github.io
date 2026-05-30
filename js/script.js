// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Responsive behavior handling
document.addEventListener('DOMContentLoaded', function() {
  // Prevent zoom on double-tap for faster interactions on mobile
  let lastTouchEnd = 0;
  document.addEventListener('touchend', function(event) {
    let now = new Date().getTime();
    if (now - lastTouchEnd <= 300) {
      event.preventDefault();
    }
    lastTouchEnd = now;
  }, false);

  // Handle responsive nav if needed (future enhancement for hamburger menu)
  const navLinks = document.querySelector('.nav-links');
  if (navLinks) {
    // Track if nav needs to be hidden on smaller screens
    const checkNavVisibility = () => {
      if (window.innerWidth <= 768) {
        navLinks.style.display = 'none';
      } else {
        navLinks.style.display = 'flex';
      }
    };

    window.addEventListener('resize', checkNavVisibility);
    checkNavVisibility();
  }
});

// Improve touch interactions on mobile
if ('ontouchstart' in window) {
  document.documentElement.classList.add('touch-device');
  
  const buttons = document.querySelectorAll('.btn, .nav-links a');
  buttons.forEach(btn => {
    btn.addEventListener('touchstart', function() {
      this.style.transform = 'scale(0.98)';
    });
    btn.addEventListener('touchend', function() {
      this.style.transform = 'scale(1)';
    });
  });
}
