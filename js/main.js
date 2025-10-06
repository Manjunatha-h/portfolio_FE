/**
 * Main JavaScript Module
 * Handles site initialization, navigation, and public-facing features
 */

import { loadCertificates, searchCertificates } from './services/certService.js';
import { loadInternships } from './services/internService.js';
import { renderCertifications, renderInternships } from './renderers.js';
import { debounce, smoothScrollTo, showToast } from './utils.js';

/**
 * Initialize the portfolio website
 */
function init() {
    initNavigation();
    initScrollEffects();
    initDynamicContent();
    initContactForm();
    initProjectToggles();
    initCertificateSearch();
}

/**
 * Initialize navigation functionality
 */
function initNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav__link');
    
    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu?.classList.add('show-menu');
        });
    }
    
    if (navClose) {
        navClose.addEventListener('click', () => {
            navMenu?.classList.remove('show-menu');
        });
    }
    
    // Close menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu?.classList.remove('show-menu');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu?.contains(e.target) && !navToggle?.contains(e.target)) {
            navMenu?.classList.remove('show-menu');
        }
    });
    
    // Smooth scroll for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                smoothScrollTo(targetId, 70);
            }
        });
    });
}

/**
 * Initialize scroll effects (header shadow, etc.)
 */
function initScrollEffects() {
    const header = document.getElementById('header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header?.classList.add('scrolled');
        } else {
            header?.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
}

/**
 * Initialize dynamic content (certifications, internships)
 */
function initDynamicContent() {
    // Load and render certifications
    const certsContainer = document.getElementById('certifications-container');
    if (certsContainer) {
        const certificates = loadCertificates();
        renderCertifications(certificates, certsContainer);
    }
    
    // Load and render internships
    const internsContainer = document.getElementById('internships-container');
    if (internsContainer) {
        const internships = loadInternships();
        renderInternships(internships, internsContainer);
    }
}

/**
 * Initialize contact form with validation and submission
 */
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(form);
        const name = formData.get('name')?.trim();
        const email = formData.get('email')?.trim();
        const message = formData.get('message')?.trim();
        
        // Validate
        if (!name || !email || !message) {
            showToast('Please fill in all fields', 'error');
            return;
        }
        
        if (!validateEmail(email)) {
            showToast('Please enter a valid email address', 'error');
            return;
        }
        
        // Create mailto link (fallback - no backend)
        const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
        const body = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        );
        const mailtoLink = `mailto:manjunathh6789@gmail.com?subject=${subject}&body=${body}`;
        
        // Open mail client
        window.location.href = mailtoLink;
        
        // Show success message
        showToast('Opening your email client...', 'success');
        
        // Reset form
        form.reset();
    });
}

/**
 * Simple email validation
 */
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

/**
 * Initialize project detail toggles
 */
function initProjectToggles() {
    // Make this function available globally for onclick handlers
    window.toggleProjectDetails = function(button) {
        const projectCard = button.closest('.project__card');
        const details = projectCard?.querySelector('.project__details');
        
        if (!details) return;
        
        if (details.style.display === 'none' || !details.style.display) {
            details.style.display = 'block';
            button.textContent = 'Show Less';
        } else {
            details.style.display = 'none';
            button.textContent = 'Read More';
        }
    };
}

/**
 * Initialize certificate search functionality
 */
function initCertificateSearch() {
    const searchInput = document.getElementById('cert-search');
    const certsContainer = document.getElementById('certifications-container');
    
    if (!searchInput || !certsContainer) return;
    
    const handleSearch = debounce((query) => {
        const results = searchCertificates(query);
        renderCertifications(results, certsContainer);
        
        // Announce results for screen readers
        const resultCount = results.length;
        const announcement = document.createElement('div');
        announcement.setAttribute('role', 'status');
        announcement.setAttribute('aria-live', 'polite');
        announcement.className = 'sr-only';
        announcement.textContent = `Found ${resultCount} certification${resultCount !== 1 ? 's' : ''}`;
        document.body.appendChild(announcement);
        setTimeout(() => announcement.remove(), 1000);
    }, 300);
    
    searchInput.addEventListener('input', (e) => {
        handleSearch(e.target.value);
    });
}

/**
 * Reload dynamic content (useful after admin changes)
 */
export function reloadDynamicContent() {
    initDynamicContent();
}

// Initialize on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Add CSS for screen reader only content
const style = document.createElement('style');
style.textContent = `
    .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border-width: 0;
    }
`;
document.head.appendChild(style);
