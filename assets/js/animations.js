/* ========================================
   ANIMATION JAVASCRIPT
   ======================================== */

/**
 * Setup parallax effect for hero background
 */
function setupParallax() {
  const heroBg = document.querySelector('.hero-bg');
  
  if (!heroBg) return;
  
  window.addEventListener('scroll', () => {
    const scrollPosition = window.pageYOffset;
    const heroSection = document.querySelector('.hero');
    
    if (heroSection) {
      const heroBottom = heroSection.offsetHeight;
      
      // Only apply parallax while hero is visible
      if (scrollPosition < heroBottom) {
        heroBg.style.transform = `translateY(${scrollPosition * 0.5}px)`;
      }
    }
  });
  
  console.log('✓ Parallax effect initialized');
}

/**
 * Add staggered animation to cards on page load
 */
function setupCardAnimations() {
  const cards = document.querySelectorAll('.feature-card, .dept-card, .stat-card, .announcement-card');
  
  cards.forEach((card, index) => {
    card.style.animation = `fadeInUp 0.8s ease-out ${index * 0.1}s both`;
  });
  
  console.log(`✓ Setup card animations for ${cards.length} cards`);
}

/**
 * Add hover lift effect to cards
 */
function setupCardHoverEffects() {
  const cards = document.querySelectorAll('.card, .feature-card, .dept-card, .stat-card, .announcement-card');
  
  cards.forEach((card) => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });
}

/**
 * Animate counters when stats section comes into view
 */
function setupCounterAnimation() {
  const statCards = document.querySelectorAll('.stat-number');
  let animated = false;
  
  const statsSection = document.querySelector('.stats-section');
  
  if (!statsSection) return;
  
  const observerOptions = {
    threshold: 0.5
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        animateCounters();
      }
    });
  }, observerOptions);
  
  observer.observe(statsSection);
  
  function animateCounters() {
    statCards.forEach((card) => {
      const target = parseInt(card.textContent);
      const increment = target / 50;
      let current = 0;
      
      const counter = setInterval(() => {
        current += increment;
        if (current >= target) {
          card.textContent = card.textContent;
          clearInterval(counter);
        } else {
          card.textContent = Math.floor(current) + (card.textContent.includes('+') ? '+' : '%');
        }
      }, 30);
    });
  }
  
  console.log('✓ Counter animation setup complete');
}

/**
 * Add scroll to reveal text effect
 */
function setupTextReveal() {
  const texts = document.querySelectorAll('.text-reveal');
  
  const observerOptions = {
    threshold: 0.5
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'textReveal 0.8s ease-out forwards';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  texts.forEach((text) => {
    observer.observe(text);
  });
}

/**
 * Add button ripple effect
 */
function setupButtonRipple() {
  const buttons = document.querySelectorAll('.btn, button');
  
  buttons.forEach((button) => {
    button.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      ripple.classList.add('ripple');
      
      // Remove ripple after animation
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });
}

/**
 * Setup element visibility on scroll
 */
function setupVisibilityAnimations() {
  const elements = document.querySelectorAll('[data-animation]');
  
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const animation = entry.target.getAttribute('data-animation');
        entry.target.classList.add(`animate-${animation}`);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  elements.forEach((element) => {
    observer.observe(element);
  });
}

/**
 * Initialize all animations
 */
function initializeAnimations() {
  console.log('Initializing animations...');
  
  setupParallax();
  setupCardAnimations();
  setupCardHoverEffects();
  setupCounterAnimation();
  setupTextReveal();
  setupButtonRipple();
  setupVisibilityAnimations();
  
  console.log('✓ All animations initialized');
}

// Initialize animations when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeAnimations);
} else {
  initializeAnimations();
}
