/* ============================================
   GIR KATHIYAWADI RESTAURANT - MAIN JAVASCRIPT
   All JavaScript Features
   ============================================ */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ===============================
    // Loading Screen
    // ===============================
    const loadingScreen = document.querySelector('.loading-screen');
    window.addEventListener('load', function() {
        setTimeout(function() {
            loadingScreen.classList.add('hidden');
        }, 1000);
    });

    // ===============================
    // Sticky Navbar
    // ===============================
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });

    // ===============================
    // Mobile Hamburger Menu
    // ===============================
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    // ===============================
    // Smooth Scrolling
    // ===============================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===============================
    // Scroll Reveal Animations
    // ===============================
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    
    const revealOnScroll = function() {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;
        
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check

    // Staggered animation for grid items
    const gridItems = document.querySelectorAll('.dish-card, .menu-card, .gallery-item, .feature-card, .value-card, .team-card');
    
    const staggerReveal = function() {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;
        
        gridItems.forEach((item, index) => {
            const elementTop = item.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - elementVisible) {
                setTimeout(() => {
                    item.classList.add('active');
                }, index * 100);
            }
        });
    };

    window.addEventListener('scroll', staggerReveal);
    staggerReveal(); // Initial check

    // ===============================
    // Counter Animation
    // ===============================
    const counters = document.querySelectorAll('.counter');
    let countersAnimated = false;

    const animateCounters = function() {
        if (countersAnimated) return;
        
        const windowHeight = window.innerHeight;
        const elementVisible = 150;
        
        counters.forEach(counter => {
            const elementTop = counter.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - elementVisible) {
                countersAnimated = true;
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000; // 2 seconds
                const step = target / (duration / 16); // 60fps
                let current = 0;
                
                const updateCounter = function() {
                    current += step;
                    if (current < target) {
                        counter.textContent = Math.floor(current).toLocaleString();
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target.toLocaleString();
                    }
                };
                
                updateCounter();
            }
        });
    };

    window.addEventListener('scroll', animateCounters);
    animateCounters(); // Initial check

    // ===============================
    // Testimonial Slider
    // ===============================
    const reviewCards = document.querySelectorAll('.review-card');
    const dots = document.querySelectorAll('.dot');
    let currentReview = 0;
    let reviewInterval;

    const showReview = function(index) {
        reviewCards.forEach(card => card.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        reviewCards[index].classList.add('active');
        dots[index].classList.add('active');
        currentReview = index;
    };

    const nextReview = function() {
        const next = (currentReview + 1) % reviewCards.length;
        showReview(next);
    };

    const prevReview = function() {
        const prev = (currentReview - 1 + reviewCards.length) % reviewCards.length;
        showReview(prev);
    };

    // Auto-slide
    const startReviewSlider = function() {
        reviewInterval = setInterval(nextReview, 5000); // 5 seconds
    };

    const stopReviewSlider = function() {
        clearInterval(reviewInterval);
    };

    // Click on dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            stopReviewSlider();
            showReview(index);
            startReviewSlider();
        });
    });

    // Start auto-slide
    if (reviewCards.length > 0) {
        startReviewSlider();
    }

    // ===============================
    // FAQ Accordion
    // ===============================
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            const isActive = faqItem.classList.contains('active');
            
            // Close all other FAQ items
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });
            
            // Toggle current item
            if (!isActive) {
                faqItem.classList.add('active');
            }
        });
    });

    // ===============================
    // Scroll to Top Button
    // ===============================
    const scrollTopBtn = document.getElementById('scrollTop');

    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ===============================
    // Active Navigation Highlighting
    // ===============================
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', function() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            
            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            }
        });
    });

    // ===============================
    // Typing Animation (for hero section)
    // ===============================
    const typingText = document.querySelector('.typing-text');
    
    if (typingText) {
        const text = typingText.textContent;
        typingText.textContent = '';
        let index = 0;
        
        const typeText = function() {
            if (index < text.length) {
                typingText.textContent += text.charAt(index);
                index++;
                setTimeout(typeText, 100);
            }
        };
        
        // Start typing after loading screen
        setTimeout(typeText, 1500);
    }

    // ===============================
    // Parallax Effect for Hero Section
    // ===============================
    const hero = document.querySelector('.hero');
    
    if (hero) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const parallaxSpeed = 0.5;
            
            if (scrolled < window.innerHeight) {
                hero.style.backgroundPositionY = scrolled * parallaxSpeed + 'px';
            }
        });
    }

    // ===============================
    // Image Lazy Loading Enhancement
    // ===============================
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    if ('loading' in HTMLImageElement.prototype) {
        // Browser supports lazy loading
        lazyImages.forEach(img => {
            img.addEventListener('load', function() {
                this.classList.add('loaded');
            });
        });
    } else {
        // Fallback for browsers that don't support lazy loading
        const lazyLoadObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });

        lazyImages.forEach(img => {
            lazyLoadObserver.observe(img);
        });
    }

    // ===============================
    // Prevent Default on Empty Links
    // ===============================
    document.querySelectorAll('a[href="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
        });
    });

    // ===============================
    // Add Active Class to Current Page
    // ===============================
    const currentPage = window.location.pathname.split('/').pop();
    const navLinksAll = document.querySelectorAll('.nav-link');
    
    navLinksAll.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });

    // ===============================
    // Console Welcome Message
    // ===============================
    console.log('%c🍽️ Gir Kathiyawadi Restaurant', 'color: #FF6B35; font-size: 20px; font-weight: bold;');
    console.log('%cThis is a demo portfolio website.', 'color: #cccccc; font-size: 14px;');
    console.log('%cBuilt with HTML, CSS, and Vanilla JavaScript', 'color: #FFD700; font-size: 12px;');
});

// ===============================
// Utility Functions
// ===============================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = function() {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for performance
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Get element with error handling
function getElement(selector) {
    const element = document.querySelector(selector);
    if (!element) {
        console.warn(`Element not found: ${selector}`);
    }
    return element;
}

// Get all elements with error handling
function getElements(selector) {
    const elements = document.querySelectorAll(selector);
    if (elements.length === 0) {
        console.warn(`No elements found: ${selector}`);
    }
    return elements;
}
