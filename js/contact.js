/* ============================================
   GIR KATHIYAWADI RESTAURANT - CONTACT JAVASCRIPT
   Contact Form Validation
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    
    // ===============================
    // Contact Form Validation
    // ===============================
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Reset previous errors
            resetErrors();
            
            // Validate form
            let isValid = true;
            
            // Validate name
            const name = document.getElementById('name');
            if (!validateName(name.value)) {
                showError('nameError', 'Please enter a valid name (at least 2 characters)');
                isValid = false;
            }
            
            // Validate email
            const email = document.getElementById('email');
            if (!validateEmail(email.value)) {
                showError('emailError', 'Please enter a valid email address');
                isValid = false;
            }
            
            // Validate phone
            const phone = document.getElementById('phone');
            if (!validatePhone(phone.value)) {
                showError('phoneError', 'Please enter a valid 10-digit phone number');
                isValid = false;
            }
            
            // Validate message
            const message = document.getElementById('message');
            if (!validateMessage(message.value)) {
                showError('messageError', 'Please enter a message (at least 10 characters)');
                isValid = false;
            }
            
            // If form is valid, submit
            if (isValid) {
                // Simulate form submission
                submitForm(contactForm);
            }
        });
    }
    
    // ===============================
    // Validation Functions
    // ===============================
    
    function validateName(name) {
        return name.trim().length >= 2;
    }
    
    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email.trim());
    }
    
    function validatePhone(phone) {
        const phoneRegex = /^[0-9]{10}$/;
        return phoneRegex.test(phone.replace(/\D/g, ''));
    }
    
    function validateMessage(message) {
        return message.trim().length >= 10;
    }
    
    // ===============================
    // Error Display Functions
    // ===============================
    
    function showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
        }
    }
    
    function resetErrors() {
        const errorElements = document.querySelectorAll('.error-message');
        errorElements.forEach(element => {
            element.textContent = '';
            element.style.display = 'none';
        });
    }
    
    // ===============================
    // Real-time Validation
    // ===============================
    
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const messageInput = document.getElementById('message');
    
    if (nameInput) {
        nameInput.addEventListener('blur', function() {
            if (this.value.trim() && !validateName(this.value)) {
                showError('nameError', 'Please enter a valid name (at least 2 characters)');
            } else {
                document.getElementById('nameError').textContent = '';
            }
        });
    }
    
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            if (this.value.trim() && !validateEmail(this.value)) {
                showError('emailError', 'Please enter a valid email address');
            } else {
                document.getElementById('emailError').textContent = '';
            }
        });
    }
    
    if (phoneInput) {
        phoneInput.addEventListener('blur', function() {
            if (this.value.trim() && !validatePhone(this.value)) {
                showError('phoneError', 'Please enter a valid 10-digit phone number');
            } else {
                document.getElementById('phoneError').textContent = '';
            }
        });
        
        // Format phone number as user types
        phoneInput.addEventListener('input', function() {
            let value = this.value.replace(/\D/g, '');
            if (value.length > 10) {
                value = value.slice(0, 10);
            }
            this.value = value;
        });
    }
    
    if (messageInput) {
        messageInput.addEventListener('blur', function() {
            if (this.value.trim() && !validateMessage(this.value)) {
                showError('messageError', 'Please enter a message (at least 10 characters)');
            } else {
                document.getElementById('messageError').textContent = '';
            }
        });
    }
    
    // ===============================
    // Form Submission
    // ===============================
    
    function submitForm(form) {
        // Get form data
        const formData = new FormData(form);
        const data = {};
        
        formData.forEach((value, key) => {
            data[key] = value;
        });
        
        // Log form data (for demo purposes)
        console.log('Form submitted with data:', data);
        
        // Show success message
        if (formSuccess) {
            form.classList.add('hidden');
            formSuccess.classList.add('active');
        }
        
        // Reset form
        form.reset();
        
        // Hide success message after 5 seconds
        setTimeout(function() {
            if (formSuccess) {
                formSuccess.classList.remove('active');
                form.classList.remove('hidden');
            }
        }, 5000);
        
        // In a real application, you would send the data to a server
        // Example:
        // fetch('/api/contact', {
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json',
        //     },
        //     body: JSON.stringify(data)
        // })
        // .then(response => response.json())
        // .then(data => {
        //     console.log('Success:', data);
        // })
        // .catch(error => {
        //     console.error('Error:', error);
        // });
    }
    
    // ===============================
    // Character Counter for Message
    // ===============================
    
    if (messageInput) {
        const maxLength = 500;
        
        // Add character counter if it doesn't exist
        if (!document.querySelector('.char-counter')) {
            const counter = document.createElement('div');
            counter.className = 'char-counter';
            counter.style.cssText = 'text-align: right; font-size: 0.85rem; color: #999; margin-top: 5px;';
            counter.textContent = `0 / ${maxLength}`;
            messageInput.parentNode.appendChild(counter);
            
            messageInput.addEventListener('input', function() {
                const currentLength = this.value.length;
                counter.textContent = `${currentLength} / ${maxLength}`;
                
                if (currentLength > maxLength) {
                    counter.style.color = '#ff4444';
                    this.value = this.value.slice(0, maxLength);
                    counter.textContent = `${maxLength} / ${maxLength}`;
                } else {
                    counter.style.color = '#999';
                }
            });
        }
    }
    
    // ===============================
    // Form Field Focus Effects
    // ===============================
    
    const formInputs = document.querySelectorAll('.contact-form input, .contact-form select, .contact-form textarea');
    
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });
    
    // ===============================
    // Auto-resize Textarea
    // ===============================
    
    if (messageInput) {
        messageInput.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = this.scrollHeight + 'px';
        });
    }
    
    // ===============================
    // Form Reset Confirmation
    // ===============================
    
    const resetButton = document.querySelector('button[type="reset"]');
    
    if (resetButton) {
        resetButton.addEventListener('click', function(e) {
            if (confirm('Are you sure you want to reset the form?')) {
                resetErrors();
            } else {
                e.preventDefault();
            }
        });
    }
    
    // ===============================
    // Save Form Data to LocalStorage
    // ===============================
    
    // Save form data on input
    formInputs.forEach(input => {
        input.addEventListener('input', function() {
            const formData = {};
            formInputs.forEach(field => {
                formData[field.id] = field.value;
            });
            localStorage.setItem('contactFormData', JSON.stringify(formData));
        });
    });
    
    // Load form data on page load
    function loadFormData() {
        const savedData = localStorage.getItem('contactFormData');
        if (savedData) {
            const formData = JSON.parse(savedData);
            Object.keys(formData).forEach(key => {
                const input = document.getElementById(key);
                if (input) {
                    input.value = formData[key];
                }
            });
        }
    }
    
    // Uncomment to enable form data persistence
    // loadFormData();
    
    // Clear form data after successful submission
    function clearFormData() {
        localStorage.removeItem('contactFormData');
    }
    
    // ===============================
    // Form Accessibility
    // ===============================
    
    // Add ARIA attributes for better accessibility
    formInputs.forEach(input => {
        const label = input.previousElementSibling;
        if (label && label.tagName === 'LABEL') {
            input.setAttribute('aria-labelledby', label.id || '');
        }
        
        const errorElement = input.nextElementSibling;
        if (errorElement && errorElement.classList.contains('error-message')) {
            input.setAttribute('aria-describedby', errorElement.id);
        }
    });
    
    // ===============================
    // Form Submission Animation
    // ===============================
    
    const submitButton = contactForm ? contactForm.querySelector('button[type="submit"]') : null;
    
    if (submitButton) {
        contactForm.addEventListener('submit', function() {
            submitButton.disabled = true;
            submitButton.innerHTML = '<span class="btn-spinner"></span> Sending...';
            submitButton.style.opacity = '0.7';
        });
        
        // Reset button after submission
        function resetButton() {
            submitButton.disabled = false;
            submitButton.innerHTML = 'Send Message';
            submitButton.style.opacity = '1';
        }
    }
    
    // ===============================
    // Form Field Validation Patterns
    // ===============================
    
    // Add HTML5 validation patterns
    if (emailInput) {
        emailInput.setAttribute('pattern', '[^\\s@]+@[^\\s@]+\\.[^\\s@]+');
        emailInput.setAttribute('title', 'Please enter a valid email address');
    }
    
    if (phoneInput) {
        phoneInput.setAttribute('pattern', '[0-9]{10}');
        phoneInput.setAttribute('title', 'Please enter a 10-digit phone number');
        phoneInput.setAttribute('maxlength', '10');
    }
    
    if (nameInput) {
        nameInput.setAttribute('minlength', '2');
        nameInput.setAttribute('title', 'Please enter at least 2 characters');
    }
    
    if (messageInput) {
        messageInput.setAttribute('minlength', '10');
        messageInput.setAttribute('maxlength', '500');
        messageInput.setAttribute('title', 'Please enter between 10 and 500 characters');
    }
    
    // ===============================
    // Form Success Animation
    // ===============================
    
    if (formSuccess) {
        formSuccess.style.display = 'none';
        formSuccess.style.opacity = '0';
        formSuccess.style.transition = 'opacity 0.5s ease';
        
        formSuccess.classList.add('active');
        formSuccess.style.display = 'block';
        
        // Trigger reflow
        void formSuccess.offsetWidth;
        
        formSuccess.style.opacity = '1';
    }
});

// ===============================
// Contact Form Utility Functions
// ===============================

// Sanitize user input to prevent XSS
function sanitizeInput(input) {
    const div = document.createElement('div');
    div.textContent = input;
    return div.innerHTML;
}

// Validate form field
function validateField(field, validationFn, errorElementId, errorMessage) {
    const isValid = validationFn(field.value);
    const errorElement = document.getElementById(errorElementId);
    
    if (!isValid) {
        if (errorElement) {
            errorElement.textContent = errorMessage;
            errorElement.style.display = 'block';
        }
        field.classList.add('error');
        return false;
    } else {
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.style.display = 'none';
        }
        field.classList.remove('error');
        return true;
    }
}

// Check if form has errors
function hasFormErrors(form) {
    const errorElements = form.querySelectorAll('.error-message');
    let hasErrors = false;
    
    errorElements.forEach(element => {
        if (element.textContent.trim() !== '') {
            hasErrors = true;
        }
    });
    
    return hasErrors;
}
