// ==========================================================================
// Project Portfolio - JavaScript Functionality
// Modern, Responsive, Interactive Features
// ==========================================================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ==========================================================================
    // Mobile Navigation Toggle
    // ==========================================================================
    
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenu && navMenu) {
        mobileMenu.addEventListener('click', function() {
            mobileMenu.classList.toggle('is-active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.remove('is-active');
                navMenu.classList.remove('active');
            });
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInsideNav = navMenu.contains(event.target) || mobileMenu.contains(event.target);
            if (!isClickInsideNav && navMenu.classList.contains('active')) {
                mobileMenu.classList.remove('is-active');
                navMenu.classList.remove('active');
            }
        });
    }

    // ==========================================================================
    // Navbar Scroll Effect
    // ==========================================================================
    
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add shadow when scrolled
        if (scrollTop > 10) {
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        }

        // Hide/show navbar on scroll (optional - can be enabled)
        /*
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        */
        
        lastScrollTop = scrollTop;
    });

    // ==========================================================================
    // FAQ Accordion
    // ==========================================================================
    
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        if (question && answer) {
            question.addEventListener('click', function() {
                // Close other open items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                        const otherAnswer = otherItem.querySelector('.faq-answer');
                        if (otherAnswer) {
                            otherAnswer.style.maxHeight = null;
                        }
                    }
                });

                // Toggle current item
                item.classList.toggle('active');
                
                if (item.classList.contains('active')) {
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                } else {
                    answer.style.maxHeight = null;
                }
            });
        }
    });

    // ==========================================================================
    // Contact Form Validation and Handling
    // ==========================================================================
    
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        // Form validation functions
        function validateEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }

        function validatePhone(phone) {
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            return phone === '' || phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
        }

        function showError(fieldId, message) {
            const errorElement = document.getElementById(fieldId + 'Error');
            const field = document.getElementById(fieldId);
            
            if (errorElement && field) {
                errorElement.textContent = message;
                field.style.borderColor = '#ef4444';
                field.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.1)';
            }
        }

        function clearError(fieldId) {
            const errorElement = document.getElementById(fieldId + 'Error');
            const field = document.getElementById(fieldId);
            
            if (errorElement && field) {
                errorElement.textContent = '';
                field.style.borderColor = '#e5e7eb';
                field.style.boxShadow = 'none';
            }
        }

        function showSuccess() {
            const successElement = document.getElementById('formSuccess');
            if (successElement) {
                successElement.style.display = 'flex';
                successElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }

        // Real-time validation
        const nameField = document.getElementById('name');
        const emailField = document.getElementById('email');
        const phoneField = document.getElementById('phone');
        const subjectField = document.getElementById('subject');
        const messageField = document.getElementById('message');

        if (nameField) {
            nameField.addEventListener('blur', function() {
                if (this.value.trim().length < 2) {
                    showError('name', 'Name must be at least 2 characters long');
                } else {
                    clearError('name');
                }
            });
        }

        if (emailField) {
            emailField.addEventListener('blur', function() {
                if (!validateEmail(this.value)) {
                    showError('email', 'Please enter a valid email address');
                } else {
                    clearError('email');
                }
            });
        }

        if (phoneField) {
            phoneField.addEventListener('blur', function() {
                if (!validatePhone(this.value)) {
                    showError('phone', 'Please enter a valid phone number');
                } else {
                    clearError('phone');
                }
            });
        }

        if (subjectField) {
            subjectField.addEventListener('change', function() {
                if (!this.value) {
                    showError('subject', 'Please select a subject');
                } else {
                    clearError('subject');
                }
            });
        }

        if (messageField) {
            messageField.addEventListener('blur', function() {
                if (this.value.trim().length < 10) {
                    showError('message', 'Message must be at least 10 characters long');
                } else {
                    clearError('message');
                }
            });
        }

        // Form submission
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            
            // Validate name
            const name = nameField ? nameField.value.trim() : '';
            if (name.length < 2) {
                showError('name', 'Name must be at least 2 characters long');
                isValid = false;
            } else {
                clearError('name');
            }
            
            // Validate email
            const email = emailField ? emailField.value.trim() : '';
            if (!validateEmail(email)) {
                showError('email', 'Please enter a valid email address');
                isValid = false;
            } else {
                clearError('email');
            }
            
            // Validate phone (optional)
            const phone = phoneField ? phoneField.value.trim() : '';
            if (phone && !validatePhone(phone)) {
                showError('phone', 'Please enter a valid phone number');
                isValid = false;
            } else {
                clearError('phone');
            }
            
            // Validate subject
            const subject = subjectField ? subjectField.value : '';
            if (!subject) {
                showError('subject', 'Please select a subject');
                isValid = false;
            } else {
                clearError('subject');
            }
            
            // Validate message
            const message = messageField ? messageField.value.trim() : '';
            if (message.length < 10) {
                showError('message', 'Message must be at least 10 characters long');
                isValid = false;
            } else {
                clearError('message');
            }
            
            if (isValid) {
                // Hide form and show success message
                contactForm.style.display = 'none';
                showSuccess();
                
                // In a real application, you would send the form data to a server
                console.log('Form submitted successfully:', {
                    name,
                    email,
                    phone,
                    subject,
                    message,
                    newsletter: document.getElementById('newsletter')?.checked
                });
                
                // Reset form after a delay (optional)
                setTimeout(() => {
                    contactForm.reset();
                    contactForm.style.display = 'block';
                    document.getElementById('formSuccess').style.display = 'none';
                }, 5000);
            } else {
                // Scroll to first error
                const firstError = document.querySelector('.error-message:not(:empty)');
                if (firstError) {
                    const field = firstError.previousElementSibling;
                    if (field) {
                        field.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        field.focus();
                    }
                }
            }
        });
    }

    // ==========================================================================
    // Smooth Scrolling for Internal Links
    // ==========================================================================
    
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ==========================================================================
    // Intersection Observer for Animations
    // ==========================================================================
    
    const animatedElements = document.querySelectorAll('.feature-card, .service-card, .value-card, .process-step');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Initialize animation styles and observe elements
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(element);
    });

    // ==========================================================================
    // Loading State for Buttons
    // ==========================================================================
    
    function addButtonLoading(button, originalText) {
        button.disabled = true;
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        
        // Remove loading state after a delay (for demo purposes)
        setTimeout(() => {
            button.disabled = false;
            button.innerHTML = originalText;
        }, 2000);
    }

    // Add loading state to form submit button
    const submitButton = contactForm?.querySelector('button[type="submit"]');
    if (submitButton) {
        const originalButtonText = submitButton.innerHTML;
        
        contactForm.addEventListener('submit', function() {
            // Only add loading if form is valid
            const errors = contactForm.querySelectorAll('.error-message:not(:empty)');
            if (errors.length === 0) {
                addButtonLoading(submitButton, originalButtonText);
            }
        });
    }

    // ==========================================================================
    // Dynamic Copyright Year
    // ==========================================================================
    
    const copyrightElements = document.querySelectorAll('.footer-bottom p');
    copyrightElements.forEach(element => {
        if (element.textContent.includes('2024')) {
            element.textContent = element.textContent.replace('2024', new Date().getFullYear());
        }
    });

    // ==========================================================================
    // Service Card Hover Effects
    // ==========================================================================
    
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.service-icon');
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.service-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });

    // ==========================================================================
    // Feature Card Hover Effects
    // ==========================================================================
    
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.feature-icon');
            if (icon) {
                icon.style.transform = 'scale(1.1)';
                icon.style.background = 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.feature-icon');
            if (icon) {
                icon.style.transform = 'scale(1)';
                icon.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            }
        });
    });

    // ==========================================================================
    // Lazy Loading for Images
    // ==========================================================================
    
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));

    // ==========================================================================
    // Keyboard Navigation Improvements
    // ==========================================================================
    
    // Enhanced tab navigation for FAQ
    faqItems.forEach((item, index) => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.setAttribute('tabindex', '0');
            question.setAttribute('role', 'button');
            question.setAttribute('aria-expanded', 'false');
            
            question.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    question.click();
                    question.setAttribute('aria-expanded', 
                        item.classList.contains('active') ? 'true' : 'false');
                }
            });
        }
    });

    // ==========================================================================
    // Performance Optimization - Debounce Function
    // ==========================================================================
    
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

    // Debounce scroll events for better performance
    const debouncedScrollHandler = debounce(() => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 10) {
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    }, 16); // ~60fps

    window.addEventListener('scroll', debouncedScrollHandler);

    // ==========================================================================
    // Error Handling and Fallbacks
    // ==========================================================================
    
    // Handle potential errors gracefully
    window.addEventListener('error', function(e) {
        console.error('JavaScript error:', e.error);
        // You could send error reports to a logging service here
    });

    // Fallback for older browsers that don't support IntersectionObserver
    if (!window.IntersectionObserver) {
        animatedElements.forEach(element => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        });
    }

    console.log('🚀 Project Portfolio JavaScript loaded successfully!');
});

// ==========================================================================
// Utility Functions (available globally)
// ==========================================================================

// Function to toggle dark mode (can be used in the future)
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Function to initialize dark mode from localStorage
function initDarkMode() {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    if (darkMode) {
        document.body.classList.add('dark-mode');
    }
}

// Function to format phone numbers
function formatPhoneNumber(phoneNumber) {
    const cleaned = phoneNumber.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
        return '(' + match[1] + ') ' + match[2] + '-' + match[3];
    }
    return phoneNumber;
}