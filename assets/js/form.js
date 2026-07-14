/* ========================================
   FORM JAVASCRIPT
   ======================================== */

/**
 * Setup form validation and submission
 */
function setupForms() {
  const forms = document.querySelectorAll('form');
  
  forms.forEach((form) => {
    form.addEventListener('submit', handleFormSubmit);
  });
  
  // Setup input validation on blur
  const inputs = document.querySelectorAll('input, textarea, select');
  inputs.forEach((input) => {
    input.addEventListener('blur', validateInput);
    input.addEventListener('focus', clearInputError);
  });
  
  console.log(`✓ Setup forms (${forms.length} found)`);
}

/**
 * Handle form submission
 */
function handleFormSubmit(e) {
  e.preventDefault();
  
  const form = e.target;
  console.log('Form submitted:', form);
  
  // Validate all inputs
  const inputs = form.querySelectorAll('input, textarea, select');
  let isValid = true;
  
  inputs.forEach((input) => {
    if (!validateInput({ target: input })) {
      isValid = false;
    }
  });
  
  if (!isValid) {
    console.log('Form validation failed');
    showNotification('Please fix the errors below', 'error');
    return;
  }
  
  // Collect form data
  const formData = new FormData(form);
  const data = Object.fromEntries(formData);
  
  console.log('Form data:', data);
  
  // Simulate form submission
  submitFormData(form, data);
}

/**
 * Validate individual input
 */
function validateInput(e) {
  const input = e.target;
  const value = input.value.trim();
  let isValid = true;
  let errorMessage = '';
  
  // Check required
  if (input.required && value === '') {
    isValid = false;
    errorMessage = 'This field is required';
  }
  
  // Check email
  if (input.type === 'email' && value !== '') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      isValid = false;
      errorMessage = 'Please enter a valid email';
    }
  }
  
  // Check phone
  if (input.type === 'tel' && value !== '') {
    const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
    if (!phoneRegex.test(value)) {
      isValid = false;
      errorMessage = 'Please enter a valid phone number';
    }
  }
  
  // Check minimum length
  if (input.minLength && value.length > 0 && value.length < input.minLength) {
    isValid = false;
    errorMessage = `Minimum ${input.minLength} characters required`;
  }
  
  // Show/hide error
  if (!isValid) {
    showInputError(input, errorMessage);
  } else {
    clearInputError({ target: input });
  }
  
  return isValid;
}

/**
 * Show input error
 */
function showInputError(input, message) {
  input.classList.add('error');
  input.style.borderColor = '#D32F2F';
  input.style.boxShadow = '0 0 0 3px rgba(211, 47, 47, 0.1)';
  
  // Remove existing error message
  const existingError = input.nextElementSibling;
  if (existingError && existingError.classList.contains('error-message')) {
    existingError.remove();
  }
  
  // Add error message
  const errorDiv = document.createElement('div');
  errorDiv.className = 'error-message';
  errorDiv.style.color = '#D32F2F';
  errorDiv.style.fontSize = '0.875rem';
  errorDiv.style.marginTop = '0.25rem';
  errorDiv.textContent = message;
  input.parentNode.insertBefore(errorDiv, input.nextSibling);
}

/**
 * Clear input error
 */
function clearInputError(e) {
  const input = e.target;
  input.classList.remove('error');
  input.style.borderColor = '';
  input.style.boxShadow = '';
  
  const errorMessage = input.nextElementSibling;
  if (errorMessage && errorMessage.classList.contains('error-message')) {
    errorMessage.remove();
  }
}

/**
 * Submit form data (mock)
 */
function submitFormData(form, data) {
  // Disable submit button
  const submitBtn = form.querySelector('button[type="submit"], input[type="submit"]');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
  }
  
  // Simulate API call
  setTimeout(() => {
    console.log('Form data submitted:', data);
    
    showNotification('Thank you! Your message has been received.', 'success');
    
    // Reset form
    form.reset();
    
    // Re-enable button
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Submit';
    }
  }, 1500);
}

/**
 * Show notification toast
 */
function showNotification(message, type = 'info') {
  // Create notification container if it doesn't exist
  let container = document.getElementById('notification-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'notification-container';
    container.style.position = 'fixed';
    container.style.top = '100px';
    container.style.right = '20px';
    container.style.zIndex = '9999';
    container.style.maxWidth = '400px';
    document.body.appendChild(container);
  }
  
  // Create notification
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.style.background = type === 'success' ? '#4CAF50' : type === 'error' ? '#D32F2F' : '#2196F3';
  notification.style.color = 'white';
  notification.style.padding = '16px';
  notification.style.borderRadius = '5px';
  notification.style.marginBottom = '10px';
  notification.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
  notification.style.animation = 'slideInUp 0.3s ease-out';
  notification.textContent = message;
  
  container.appendChild(notification);
  
  // Auto remove
  setTimeout(() => {
    notification.style.animation = 'fadeOut 0.3s ease-out forwards';
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 3000);
}

/**
 * Setup newsletter subscription
 */
function setupNewsletter() {
  const newsletterForm = document.querySelector('.newsletter-form');
  
  if (!newsletterForm) return;
  
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = newsletterForm.querySelector('input[type="email"]');
    
    if (email && email.value) {
      console.log('Newsletter signup:', email.value);
      showNotification('Successfully subscribed to newsletter!', 'success');
      email.value = '';
    }
  });
  
  console.log('✓ Newsletter subscription setup complete');
}

/**
 * Initialize all forms
 */
function initializeForms() {
  console.log('Initializing forms...');
  setupForms();
  setupNewsletter();
  console.log('✓ Forms initialized');
}

// Initialize forms when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeForms);
} else {
  initializeForms();
}
