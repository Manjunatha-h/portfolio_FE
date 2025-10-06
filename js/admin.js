/**
 * Admin Panel Module
 * Handles authentication, CRUD operations, and admin UI
 * 
 * SECURITY WARNING: This uses client-side authentication for DEVELOPMENT ONLY!
 * For production, implement proper server-side authentication.
 */

import { 
    loadCertificates, 
    addCertificate, 
    updateCertificate, 
    removeCertificate,
    getCertificateById 
} from './services/certService.js';

import { 
    loadInternships, 
    addInternship, 
    updateInternship, 
    removeInternship,
    getInternshipById 
} from './services/internService.js';

import {
    renderCertificationsTable,
    renderInternshipsTable,
    renderCertificatePreview,
    renderInternshipPreview
} from './renderers.js';

import { showToast, formDataToObject } from './utils.js';

/**
 * DEV CREDENTIALS - DO NOT COMMIT TO PUBLIC REPO!
 * 
 * For production:
 * 1. Remove these hardcoded credentials
 * 2. Implement server-side authentication endpoint
 * 3. Store credentials securely in environment variables
 * 4. Use JWT tokens or session-based auth
 * 
 * Recommended approach:
 * - Create serverless function (Vercel, Netlify Functions, AWS Lambda)
 * - Endpoint: POST /api/admin/login
 * - Validate credentials server-side
 * - Return JWT token on success
 * - Store token in localStorage (with expiry)
 * - Validate token on all admin API calls
 */
const DEV_ADMIN = {
    email: 'manjunathh6789@gmail.com',
    password: 'Manju@2006'
};

const TOKEN_KEY = 'mh_admin_token';
let currentEditCertId = null;
let currentEditInternId = null;

/**
 * Initialize admin panel
 */
function init() {
    // Check if user is logged in
    if (isLoggedIn()) {
        showDashboard();
        initDashboard();
    } else {
        showLogin();
        initLogin();
    }
}

/**
 * Initialize login form
 */
function initLogin() {
    const loginForm = document.getElementById('login-form');
    const loginError = document.getElementById('login-error');
    
    if (!loginForm) return;
    
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(loginForm);
        const email = formData.get('email')?.trim();
        const password = formData.get('password');
        
        if (login(email, password)) {
            loginError.style.display = 'none';
            showDashboard();
            initDashboard();
        } else {
            loginError.textContent = 'Invalid email or password';
            loginError.style.display = 'block';
        }
    });
}

/**
 * Login function - DEV ONLY!
 * @param {string} email 
 * @param {string} password 
 * @returns {boolean} Success status
 */
function login(email, password) {
    // DEV ONLY - Replace with server-side authentication!
    if (email === DEV_ADMIN.email && password === DEV_ADMIN.password) {
        // Create a simple token (NOT SECURE - for dev only)
        const token = btoa(`${email}|${Date.now()}`);
        localStorage.setItem(TOKEN_KEY, token);
        return true;
    }
    return false;
}

/**
 * Check if user is logged in
 * @returns {boolean}
 */
function isLoggedIn() {
    return Boolean(localStorage.getItem(TOKEN_KEY));
}

/**
 * Logout function
 */
function logout() {
    localStorage.removeItem(TOKEN_KEY);
    showLogin();
    initLogin();
}

/**
 * Show login screen
 */
function showLogin() {
    document.getElementById('login-screen').style.display = 'flex';
    document.getElementById('admin-dashboard').style.display = 'none';
}

/**
 * Show dashboard
 */
function showDashboard() {
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('admin-dashboard').style.display = 'flex';
}

/**
 * Initialize dashboard functionality
 */
function initDashboard() {
    initTabs();
    initLogout();
    initCertificationsTab();
    initInternshipsTab();
}

/**
 * Initialize tab navigation
 */
function initTabs() {
    const tabButtons = document.querySelectorAll('.admin-nav__item');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabName = button.dataset.tab;
            
            // Update active states
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Show corresponding tab
            document.querySelectorAll('.admin-tab').forEach(tab => {
                tab.classList.remove('active');
            });
            document.getElementById(`tab-${tabName}`)?.classList.add('active');
        });
    });
}

/**
 * Initialize logout
 */
function initLogout() {
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }
}

/**
 * Initialize certifications tab
 */
function initCertificationsTab() {
    const tbody = document.getElementById('certs-table-body');
    const addBtn = document.getElementById('add-cert-btn');
    
    // Load and render certificates
    function loadAndRender() {
        const certs = loadCertificates();
        renderCertificationsTable(certs, tbody);
        attachCertEventHandlers();
    }
    
    loadAndRender();
    
    // Add button
    if (addBtn) {
        addBtn.addEventListener('click', () => {
            currentEditCertId = null;
            openCertModal();
        });
    }
    
    // Initialize modal
    initCertModal(loadAndRender);
}

/**
 * Attach event handlers to cert table actions
 */
function attachCertEventHandlers() {
    // Edit buttons
    document.querySelectorAll('#certs-table-body .btn-edit').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            currentEditCertId = id;
            const cert = getCertificateById(id);
            if (cert) {
                openCertModal(cert);
            }
        });
    });
    
    // Delete buttons
    document.querySelectorAll('#certs-table-body .btn-delete').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            const cert = getCertificateById(id);
            if (cert && confirm(`Delete certificate "${cert.title}"?`)) {
                try {
                    removeCertificate(id);
                    showToast('Certificate deleted successfully', 'success');
                    
                    // Reload table
                    const tbody = document.getElementById('certs-table-body');
                    const certs = loadCertificates();
                    renderCertificationsTable(certs, tbody);
                    attachCertEventHandlers();
                } catch (error) {
                    showToast('Failed to delete certificate', 'error');
                }
            }
        });
    });
}

/**
 * Initialize certificate modal
 */
function initCertModal(reloadCallback) {
    const modal = document.getElementById('cert-modal');
    const closeBtn = document.getElementById('cert-modal-close');
    const form = document.getElementById('cert-form');
    const previewBtn = document.getElementById('cert-preview-btn');
    
    // Close button
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
            form.reset();
        });
    }
    
    // Close on outside click
    modal?.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            form.reset();
        }
    });
    
    // Preview button
    if (previewBtn) {
        previewBtn.addEventListener('click', () => {
            const formData = new FormData(form);
            const cert = formDataToObject(formData);
            showCertPreview(cert);
        });
    }
    
    // Form submission
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(form);
            const cert = formDataToObject(formData);
            
            // Remove id from cert object
            delete cert.id;
            
            try {
                if (currentEditCertId) {
                    updateCertificate(currentEditCertId, cert);
                    showToast('Certificate updated successfully', 'success');
                } else {
                    addCertificate(cert);
                    showToast('Certificate added successfully', 'success');
                }
                
                modal.style.display = 'none';
                form.reset();
                currentEditCertId = null;
                
                if (reloadCallback) reloadCallback();
            } catch (error) {
                showToast('Failed to save certificate', 'error');
            }
        });
    }
}

/**
 * Open certificate modal
 */
function openCertModal(cert = null) {
    const modal = document.getElementById('cert-modal');
    const title = document.getElementById('cert-modal-title');
    const form = document.getElementById('cert-form');
    
    if (cert) {
        // Edit mode
        title.textContent = 'Edit Certificate';
        document.getElementById('cert-id').value = cert.id;
        document.getElementById('cert-title').value = cert.title;
        document.getElementById('cert-issuer').value = cert.issuer;
        document.getElementById('cert-link').value = cert.link;
        document.getElementById('cert-date').value = cert.date;
        document.getElementById('cert-notes').value = cert.notes || '';
    } else {
        // Add mode
        title.textContent = 'Add Certificate';
        form.reset();
    }
    
    modal.style.display = 'flex';
}

/**
 * Show certificate preview
 */
function showCertPreview(cert) {
    const modal = document.getElementById('preview-modal');
    const container = document.getElementById('preview-content');
    const closeBtn = document.getElementById('preview-modal-close');
    
    renderCertificatePreview(cert, container);
    modal.style.display = 'flex';
    
    // Close handlers
    const closeModal = () => {
        modal.style.display = 'none';
    };
    
    closeBtn.onclick = closeModal;
    modal.onclick = (e) => {
        if (e.target === modal) closeModal();
    };
}

/**
 * Initialize internships tab
 */
function initInternshipsTab() {
    const tbody = document.getElementById('interns-table-body');
    const addBtn = document.getElementById('add-intern-btn');
    
    // Load and render internships
    function loadAndRender() {
        const interns = loadInternships();
        renderInternshipsTable(interns, tbody);
        attachInternEventHandlers();
    }
    
    loadAndRender();
    
    // Add button
    if (addBtn) {
        addBtn.addEventListener('click', () => {
            currentEditInternId = null;
            openInternModal();
        });
    }
    
    // Initialize modal
    initInternModal(loadAndRender);
}

/**
 * Attach event handlers to intern table actions
 */
function attachInternEventHandlers() {
    // View buttons
    document.querySelectorAll('#interns-table-body .btn-view').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            const intern = getInternshipById(id);
            if (intern) {
                showInternPreview(intern);
            }
        });
    });
    
    // Edit buttons
    document.querySelectorAll('#interns-table-body .btn-edit').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            currentEditInternId = id;
            const intern = getInternshipById(id);
            if (intern) {
                openInternModal(intern);
            }
        });
    });
    
    // Delete buttons
    document.querySelectorAll('#interns-table-body .btn-delete').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            const intern = getInternshipById(id);
            if (intern && confirm(`Delete internship "${intern.title}"?`)) {
                try {
                    removeInternship(id);
                    showToast('Internship deleted successfully', 'success');
                    
                    // Reload table
                    const tbody = document.getElementById('interns-table-body');
                    const interns = loadInternships();
                    renderInternshipsTable(interns, tbody);
                    attachInternEventHandlers();
                } catch (error) {
                    showToast('Failed to delete internship', 'error');
                }
            }
        });
    });
}

/**
 * Initialize internship modal
 */
function initInternModal(reloadCallback) {
    const modal = document.getElementById('intern-modal');
    const closeBtn = document.getElementById('intern-modal-close');
    const form = document.getElementById('intern-form');
    const previewBtn = document.getElementById('intern-preview-btn');
    
    // Close button
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
            form.reset();
        });
    }
    
    // Close on outside click
    modal?.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            form.reset();
        }
    });
    
    // Preview button
    if (previewBtn) {
        previewBtn.addEventListener('click', () => {
            const formData = new FormData(form);
            const intern = formDataToObject(formData);
            showInternPreview(intern);
        });
    }
    
    // Form submission
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(form);
            const intern = formDataToObject(formData);
            
            // Remove id from intern object
            delete intern.id;
            
            try {
                if (currentEditInternId) {
                    updateInternship(currentEditInternId, intern);
                    showToast('Internship updated successfully', 'success');
                } else {
                    addInternship(intern);
                    showToast('Internship added successfully', 'success');
                }
                
                modal.style.display = 'none';
                form.reset();
                currentEditInternId = null;
                
                if (reloadCallback) reloadCallback();
            } catch (error) {
                showToast('Failed to save internship', 'error');
            }
        });
    }
}

/**
 * Open internship modal
 */
function openInternModal(intern = null) {
    const modal = document.getElementById('intern-modal');
    const title = document.getElementById('intern-modal-title');
    const form = document.getElementById('intern-form');
    
    if (intern) {
        // Edit mode
        title.textContent = 'Edit Internship';
        document.getElementById('intern-id').value = intern.id;
        document.getElementById('intern-title').value = intern.title;
        document.getElementById('intern-organization').value = intern.organization;
        document.getElementById('intern-start-date').value = intern.startDate;
        document.getElementById('intern-end-date').value = intern.endDate;
        document.getElementById('intern-description').value = intern.description;
        document.getElementById('intern-tech').value = intern.tech || '';
        document.getElementById('intern-link').value = intern.link || '';
    } else {
        // Add mode
        title.textContent = 'Add Internship';
        form.reset();
    }
    
    modal.style.display = 'flex';
}

/**
 * Show internship preview
 */
function showInternPreview(intern) {
    const modal = document.getElementById('preview-modal');
    const container = document.getElementById('preview-content');
    const closeBtn = document.getElementById('preview-modal-close');
    
    renderInternshipPreview(intern, container);
    modal.style.display = 'flex';
    
    // Close handlers
    const closeModal = () => {
        modal.style.display = 'none';
    };
    
    closeBtn.onclick = closeModal;
    modal.onclick = (e) => {
        if (e.target === modal) closeModal();
    };
}

// Initialize on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
