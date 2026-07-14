/* ========================================
   MAIN JAVASCRIPT FILE
   ======================================== */

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  console.log('✓ DOM Content Loaded - Initializing Trimurti College Website');
  
  // Hide loading screen
  hideLoadingScreen();
  
  // Initialize all functions
  initializeApp();
});

/**
 * Main initialization function
 */
function initializeApp() {
  console.log('Initializing application...');
  
  // Setup back to top button
  setupBackToTopButton();
  
  // Setup scroll animations
  setupScrollReveal();
  
  // Setup smooth scrolling
  setupSmoothScrolling();
  
  // Setup window resize listener
  setupResizeListener();
  
  console.log('✓ Application initialized');
}

/**
 * Hide loading screen
 */
function hideLoadingScreen() {
  const loadingScreen = document.getElementById('loading-screen');
  if (loadingScreen) {
    setTimeout(() => {
      loadingScreen.classList.add('hidden');
      console.log('✓ Loading screen hidden');
    }, 500);
  }
}

/**
 * Setup Back to Top Button
 */
function setupBackToTopButton() {
  const backToTopBtn = document.getElementById('back-to-top');
  
  if (!backToTopBtn) return;
  
  // Show/hide button based on scroll position
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });
  
  // Scroll to top when clicked
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
  
  console.log('✓ Back to top button setup complete');
}

/**
 * Setup Scroll Reveal Animations
 */
function setupScrollReveal() {
  const elements = document.querySelectorAll('.scroll-reveal');
  
  if (elements.length === 0) {
    console.log('No scroll reveal elements found');
    return;
  }
  
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Add slight delay for staggered effect
        setTimeout(() => {
          entry.target.classList.add('reveal');
        }, index * 50);
        
        // Stop observing after animation
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  elements.forEach((element) => {
    observer.observe(element);
  });
  
  console.log(`✓ Setup scroll reveal for ${elements.length} elements`);
}

/**
 * Setup Smooth Scrolling for anchor links
 */
function setupSmoothScrolling() {
  const links = document.querySelectorAll('a[href^="#"]');
  
  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      
      // Skip if it's just '#'
      if (href === '#') return;
      
      const target = document.querySelector(href);
      
      if (target) {
        e.preventDefault();
        
        // Close mobile menu if open
        const navMenu = document.getElementById('nav-menu');
        const menuToggle = document.getElementById('menu-toggle');
        if (navMenu && navMenu.classList.contains('active')) {
          navMenu.classList.remove('active');
          menuToggle.classList.remove('active');
        }
        
        // Scroll to target
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
  
  console.log('✓ Smooth scrolling setup complete');
}

/**
 * Setup Window Resize Listener
 */
function setupResizeListener() {
  let resizeTimer;
  
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      handleResize();
    }, 250);
  });
}

/**
 * Handle window resize
 */
function handleResize() {
  // Close mobile menu on resize to desktop
  if (window.innerWidth > 768) {
    const navMenu = document.getElementById('nav-menu');
    const menuToggle = document.getElementById('menu-toggle');
    
    if (navMenu && navMenu.classList.contains('active')) {
      navMenu.classList.remove('active');
      menuToggle.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  }
}

/**
 * Utility: Add event listener with error handling
 */
function safeAddEventListener(selector, event, callback) {
  const element = document.querySelector(selector);
  if (element) {
    element.addEventListener(event, callback);
    return true;
  }
  return false;
}

/**
 * Utility: Add event listeners to multiple elements
 */
function safeAddEventListenerAll(selector, event, callback) {
  const elements = document.querySelectorAll(selector);
  if (elements.length > 0) {
    elements.forEach((element) => {
      element.addEventListener(event, callback);
    });
    return elements.length;
  }
  return 0;
}

/**
 * Utility: Check if element is in viewport
 */
function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.bottom >= 0
  );
}

/**
 * Utility: Debounce function
 */
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Utility: Throttle function
 */
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/**
 * Log version info
 */
console.log(`
%c Trimurti College Website v1.0.0 
%c Modern. Premium. Professional.
`, 'background: #D32F2F; color: white; font-weight: bold; padding: 10px;', 'background: #212121; color: #D32F2F; font-size: 12px; padding: 10px;');
