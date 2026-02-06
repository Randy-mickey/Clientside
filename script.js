// Progressive Enhancement - Interactivity Layer
// All features degrade gracefully if JavaScript fails

/**
 * Initialize all interactive elements on page load
 */
function initInteractions() {
    initMobileNavigation();
    initSmoothScroll();
    initLazyLoading();
    initScrollAnimations();
    initFocusManagement();
    updateActiveNavLink();
    initAspirationsPageInteractions();
    initContactForm();
}

/**
 * Aspirations page: optional scroll reveal for Business Ambitions images.
 * CTA hover/emphasis is handled by CSS. No lightbox; link behavior is native.
 */
function initAspirationsPageInteractions() {
    const visuals = document.querySelector('.aspirations-visuals');
    if (!visuals || !visuals.querySelector('.content-image')) return;

    if (!('IntersectionObserver' in window)) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    visuals.classList.add('reveal-ready');
    const images = visuals.querySelectorAll('.content-image');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('image-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -24px 0px'
    });

    images.forEach((img) => observer.observe(img));
}

/**
 * Mobile Navigation Toggle
 * Enhances mobile menu with hamburger toggle
 */
function initMobileNavigation() {
    const toggle = document.querySelector('.mobile-menu-toggle');
    const navList = document.querySelector('.nav-list');
    
    if (!toggle || !navList) return;
    
    toggle.addEventListener('click', function() {
        const isOpen = navList.classList.contains('mobile-open');
        navList.classList.toggle('mobile-open');
        toggle.setAttribute('aria-expanded', !isOpen);
        
        // Update toggle icon
        const icon = toggle.querySelector('span');
        if (icon) {
            icon.textContent = isOpen ? '☰' : '✕';
        }
    });
    
    // Close menu when clicking outside or on a link
    document.addEventListener('click', function(e) {
        if (!toggle.contains(e.target) && !navList.contains(e.target)) {
            navList.classList.remove('mobile-open');
            toggle.setAttribute('aria-expanded', 'false');
            const icon = toggle.querySelector('span');
            if (icon) {
                icon.textContent = '☰';
            }
        }
    });
    
    // Close menu when clicking nav links (mobile)
    const navLinks = navList.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 767) {
                navList.classList.remove('mobile-open');
                toggle.setAttribute('aria-expanded', 'false');
                const icon = toggle.querySelector('span');
                if (icon) {
                    icon.textContent = '☰';
                }
            }
        });
    });
}

/**
 * Smooth Scrolling for Anchor Links
 * Enhances native smooth scroll with better control
 */
function initSmoothScroll() {
    // Native smooth scroll is handled by CSS, but we can enhance it
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '#main-content') {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    // Update focus for accessibility
                    target.setAttribute('tabindex', '-1');
                    target.focus();
                    target.addEventListener('blur', function() {
                        target.removeAttribute('tabindex');
                    }, { once: true });
                }
            }
        });
    });
}

/**
 * Lazy Loading Image Enhancement
 * Adds loading states and error handling for lazy-loaded images
 */
function initLazyLoading() {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    
                    // Handle image load
                    img.addEventListener('load', function() {
                        this.classList.add('loaded');
                    }, { once: true });
                    
                    // Handle image error
                    img.addEventListener('error', function() {
                        this.style.display = 'none';
                        console.warn('Image failed to load:', this.src);
                    }, { once: true });
                    
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px'
        });
        
        lazyImages.forEach(img => {
            imageObserver.observe(img);
        });
    } else {
        // Fallback for browsers without IntersectionObserver
        lazyImages.forEach(img => {
            img.addEventListener('load', function() {
                this.classList.add('loaded');
            }, { once: true });
            img.classList.add('loaded');
        });
    }
}

/**
 * Scroll-based Section Animations
 * Subtle reveal animations for sections as they enter viewport
 */
function initScrollAnimations() {
    const sections = document.querySelectorAll('section');
    
    if (!('IntersectionObserver' in window)) {
        // Fallback: show all sections immediately
        sections.forEach(section => {
            section.classList.add('section-visible');
        });
        return;
    }
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.remove('section-hidden');
                entry.target.classList.add('section-visible');
                // Unobserve after animation to improve performance
                sectionObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    sections.forEach(section => {
        section.classList.add('section-hidden');
        sectionObserver.observe(section);
    });
}

/**
 * Focus Management for Accessibility
 * Improves keyboard navigation and focus visibility
 */
function initFocusManagement() {
    // Ensure skip link works properly
    const skipLink = document.querySelector('.skip-link');
    if (skipLink) {
        skipLink.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.setAttribute('tabindex', '-1');
                target.focus();
                
                // Remove tabindex after blur to maintain natural tab order
                target.addEventListener('blur', function() {
                    this.removeAttribute('tabindex');
                }, { once: true });
            }
        });
    }
    
    // Improve focus visibility for interactive elements
    const interactiveElements = document.querySelectorAll('a, button, input, textarea, select');
    interactiveElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid var(--color-primary)';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = '';
            this.style.outlineOffset = '';
        });
    });
    
    // Trap focus in mobile menu when open
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navList = document.querySelector('.nav-list');
    
    if (mobileMenuToggle && navList) {
        const handleMenuFocus = () => {
            if (navList.classList.contains('mobile-open')) {
                const firstLink = navList.querySelector('.nav-link');
                const lastLink = Array.from(navList.querySelectorAll('.nav-link')).pop();
                
                if (firstLink && lastLink) {
                    navList.addEventListener('keydown', function trapFocus(e) {
                        if (e.key === 'Tab') {
                            if (e.shiftKey && document.activeElement === firstLink) {
                                e.preventDefault();
                                lastLink.focus();
                            } else if (!e.shiftKey && document.activeElement === lastLink) {
                                e.preventDefault();
                                firstLink.focus();
                            }
                        }
                        
                        if (e.key === 'Escape') {
                            navList.classList.remove('mobile-open');
                            mobileMenuToggle.setAttribute('aria-expanded', 'false');
                            mobileMenuToggle.focus();
                            navList.removeEventListener('keydown', trapFocus);
                        }
                    });
                }
            }
        };
        
        mobileMenuToggle.addEventListener('click', handleMenuFocus);
    }
}

/**
 * Update Active Navigation Link
 * Highlights current page in navigation
 */
function updateActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || (currentPage === '' && linkHref === 'index.html')) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
        } else {
            link.classList.remove('active');
            link.removeAttribute('aria-current');
        }
    });
}

// Initialize on DOM content loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initInteractions);
} else {
    // DOM already loaded
    initInteractions();
}

// Handle browser back/forward navigation
window.addEventListener('popstate', function() {
    updateActiveNavLink();
});

/**
 * Contact Form Initialization
 * Placeholder for form validation and submission handling
 * TODO: Implement form validation (name, email format, message length)
 * TODO: Implement form submission handler (email notification or local storage)
 * TODO: Add success/error message display
 * TODO: Add loading state during submission
 * TODO: Prevent double submission
 */
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;
    
    // Placeholder: Form submission handler
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // TODO: Validate form fields
        // TODO: Check name is not empty
        // TODO: Validate email format
        // TODO: Check message is not empty and has minimum length
        
        // TODO: Show loading state on submit button
        
        // TODO: Handle form submission
        // Option 1: Send email via form service (e.g., Formspree, EmailJS)
        // Option 2: Store in localStorage for demo purposes
        // Option 3: Display success message
        
        // TODO: Display success message
        // TODO: Reset form after successful submission
        // TODO: Handle errors and display error messages
        
        console.log('Contact form submission - placeholder');
    });
    
    // Placeholder: Real-time validation on input
    const formInputs = contactForm.querySelectorAll('.form-input, .form-textarea');
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            // TODO: Validate individual field on blur
            // TODO: Show/hide error messages
            // TODO: Update aria-invalid attribute
        });
        
        input.addEventListener('input', function() {
            // TODO: Clear error message when user starts typing
        });
    });
}
