/**
 * AkeruDev - Main JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');

    // Disabilita tasto destro per tutto il sito (tranne la mail nei contatti)
    document.addEventListener('contextmenu', function (e) {
        if (e.target.id !== 'contactEmailText') {
            e.preventDefault();
        }
    });

    window.addEventListener('scroll', () => {
        // Navbar effect
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Scroll Top Button logic
        const scrollTopBtn = document.getElementById('scrollToTop');
        if (scrollTopBtn) {
            if (window.scrollY > 500) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        }
    });

    // --- 2. Mobile Menu Toggle ---
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const navList = document.querySelector('.nav-list');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navList.classList.toggle('active');
            menuToggle.classList.toggle('active');

            // Toggle aria-expanded
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', !isExpanded);
        });
    }

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navList.classList.contains('active')) {
                navList.classList.remove('active');
                menuToggle.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    });

    // --- 3. Simple Intersection Observer for Scroll Animations ---
    // (Will be applied to elements with class 'animate-on-scroll' in later sections)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => observer.observe(el));

    // --- 4. Contact Email Validation ---
    const emailBtn = document.getElementById('contactEmailBtn');
    const emailText = document.getElementById('contactEmailText');
    const privacyCheckbox = document.getElementById('privacyConsent');

    function handleEmailClick(e) {
        if (privacyCheckbox && !privacyCheckbox.checked) {
            e.preventDefault(); // Prevent mailto link from opening

            // Highlight the checkbox to show it's required
            const checkboxGroup = privacyCheckbox.closest('.checkbox-group');
            checkboxGroup.style.border = '1px solid var(--accent-primary)';
            checkboxGroup.style.padding = '10px';
            checkboxGroup.style.borderRadius = 'var(--border-radius)';
            checkboxGroup.style.backgroundColor = 'rgba(0, 229, 255, 0.05)';

            // Add a temporary animation to draw attention
            checkboxGroup.style.transition = 'all 0.3s ease';
            checkboxGroup.style.transform = 'scale(1.02)';
            setTimeout(() => {
                checkboxGroup.style.transform = 'scale(1)';
            }, 300);
        } else if (privacyCheckbox) {
            // Remove highlight if it was previously added
            const checkboxGroup = privacyCheckbox.closest('.checkbox-group');
            checkboxGroup.style.border = 'none';
            checkboxGroup.style.padding = '0';
            checkboxGroup.style.backgroundColor = 'transparent';
        }
    }

    if (emailBtn) {
        emailBtn.addEventListener('click', handleEmailClick);
    }

    if (emailText) {
        emailText.addEventListener('click', handleEmailClick);
    }

    if (privacyCheckbox) {
        // Remove highlight when user checks the box
        privacyCheckbox.addEventListener('change', function () {
            if (this.checked) {
                const checkboxGroup = this.closest('.checkbox-group');
                checkboxGroup.style.border = 'none';
                checkboxGroup.style.padding = '0';
                checkboxGroup.style.backgroundColor = 'transparent';
            }
        });
    }

    // --- 5. Cookie Consent Logic ---
    const cookieBanner = document.getElementById('cookieConsentBanner');
    const btnAccept = document.getElementById('btnAcceptCookies');
    const btnDeny = document.getElementById('btnDenyCookies');
    const btnPref = document.getElementById('btnPrefCookies');

    // Show banner if no consent choice has been made previously
    // Using localStorage as a mock. In production, use document.cookie
    if (cookieBanner && !localStorage.getItem('cookieConsent')) {
        // Small delay for better UX
        setTimeout(() => {
            cookieBanner.classList.remove('hidden');
            // Trigger animation frame for CSS transition
            requestAnimationFrame(() => {
                cookieBanner.classList.add('show');
            });
        }, 1500);
    }

    const hideBanner = (choice) => {
        localStorage.setItem('cookieConsent', choice);
        cookieBanner.classList.remove('show');
        setTimeout(() => {
            cookieBanner.classList.add('hidden');
        }, 600); // match transition time
    };

    if (btnAccept) {
        btnAccept.addEventListener('click', () => hideBanner('accepted_all'));
    }

    if (btnDeny) {
        btnDeny.addEventListener('click', () => hideBanner('denied_all'));
    }

    if (btnPref) {
        btnPref.addEventListener('click', () => {
            alert("Apertura Modal Preferenze Cookie... (Da Implementare)");
            // normally open a modal with specific cookie toggles here
        });
    }

    // --- 6. Scroll To Top Action ---
    const scrollToTopBtn = document.getElementById('scrollToTop');
    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
