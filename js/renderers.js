/**
 * Renderer Module
 * Functions to render dynamic sections of the portfolio
 */

import { formatDate, calculateDuration, sanitizeHtml } from './utils.js';

/**
 * Render certifications to the page
 * @param {Array} certificates - Array of certificate objects
 * @param {HTMLElement} container - Container element
 */
export function renderCertifications(certificates, container) {
    if (!container) return;
    
    if (!certificates || certificates.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state__icon">📜</div>
                <p class="empty-state__text">No certifications found</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = certificates.map(cert => `
        <article class="cert__card" 
                 tabindex="0" 
                 role="button"
                 aria-label="View ${sanitizeHtml(cert.title)} certificate"
                 data-cert-id="${cert.id}">
            <div class="cert__icon">🏆</div>
            <h3 class="cert__title">${sanitizeHtml(cert.title)}</h3>
            <p class="cert__issuer">${sanitizeHtml(cert.issuer)}</p>
            <p class="cert__date">${formatDate(cert.date, 'month-year')}</p>
            ${cert.notes ? `<p class="cert__notes">${sanitizeHtml(cert.notes)}</p>` : ''}
        </article>
    `).join('');
    
    // Add click handlers to open links
    container.querySelectorAll('.cert__card').forEach(card => {
        const certId = parseInt(card.dataset.certId);
        const cert = certificates.find(c => c.id === certId);
        
        if (cert && cert.link) {
            card.style.cursor = 'pointer';
            
            const openLink = () => {
                window.open(cert.link, '_blank', 'noopener,noreferrer');
            };
            
            card.addEventListener('click', openLink);
            card.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLink();
                }
            });
        }
    });
}

/**
 * Render internships to the page
 * @param {Array} internships - Array of internship objects
 * @param {HTMLElement} container - Container element
 */
export function renderInternships(internships, container) {
    if (!container) return;
    
    if (!internships || internships.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state__icon">💼</div>
                <p class="empty-state__text">No internships found</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = internships.map(intern => {
        const duration = calculateDuration(intern.startDate, intern.endDate);
        const techArray = intern.tech ? intern.tech.split(',').map(t => t.trim()) : [];
        
        return `
            <article class="internship__card">
                <div class="internship__header">
                    <h3 class="internship__title">${sanitizeHtml(intern.title)}</h3>
                    <p class="internship__org">${sanitizeHtml(intern.organization)}</p>
                </div>
                <p class="internship__duration">
                    ${formatDate(intern.startDate, 'month-year')} - ${formatDate(intern.endDate, 'month-year')}
                    ${duration ? `(${duration})` : ''}
                </p>
                <p class="internship__description">${sanitizeHtml(intern.description)}</p>
                ${techArray.length > 0 ? `
                    <div class="internship__tech">
                        ${techArray.map(tech => `<span class="tech__tag">${sanitizeHtml(tech)}</span>`).join('')}
                    </div>
                ` : ''}
                ${intern.link ? `
                    <a href="${sanitizeHtml(intern.link)}" 
                       target="_blank" 
                       rel="noopener noreferrer" 
                       class="button button--small button--outline">
                        View Details
                    </a>
                ` : ''}
            </article>
        `;
    }).join('');
}

/**
 * Render certifications table for admin panel
 * @param {Array} certificates - Array of certificate objects
 * @param {HTMLElement} tbody - Table body element
 */
export function renderCertificationsTable(certificates, tbody) {
    if (!tbody) return;
    
    if (!certificates || certificates.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; padding: 2rem;">
                    <div class="empty-state">
                        <div class="empty-state__icon">📜</div>
                        <p class="empty-state__text">No certifications added yet</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = certificates.map(cert => `
        <tr data-cert-id="${cert.id}">
            <td><strong>${sanitizeHtml(cert.title)}</strong></td>
            <td>${sanitizeHtml(cert.issuer)}</td>
            <td>${formatDate(cert.date, 'short')}</td>
            <td>
                ${cert.link ? `
                    <a href="${sanitizeHtml(cert.link)}" 
                       target="_blank" 
                       rel="noopener noreferrer"
                       class="external-link">
                        View
                    </a>
                ` : 'N/A'}
            </td>
            <td>
                <div class="table-actions">
                    <button class="btn-action btn-edit" 
                            data-id="${cert.id}" 
                            aria-label="Edit ${sanitizeHtml(cert.title)}">
                        Edit
                    </button>
                    <button class="btn-action btn-delete" 
                            data-id="${cert.id}"
                            aria-label="Delete ${sanitizeHtml(cert.title)}">
                        Delete
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

/**
 * Render internships table for admin panel
 * @param {Array} internships - Array of internship objects
 * @param {HTMLElement} tbody - Table body element
 */
export function renderInternshipsTable(internships, tbody) {
    if (!tbody) return;
    
    if (!internships || internships.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="4" style="text-align: center; padding: 2rem;">
                    <div class="empty-state">
                        <div class="empty-state__icon">💼</div>
                        <p class="empty-state__text">No internships added yet</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = internships.map(intern => {
        const duration = calculateDuration(intern.startDate, intern.endDate);
        return `
            <tr data-intern-id="${intern.id}">
                <td><strong>${sanitizeHtml(intern.title)}</strong></td>
                <td>${sanitizeHtml(intern.organization)}</td>
                <td>
                    ${formatDate(intern.startDate, 'short')} - ${formatDate(intern.endDate, 'short')}
                    ${duration ? `<br><small>(${duration})</small>` : ''}
                </td>
                <td>
                    <div class="table-actions">
                        <button class="btn-action btn-view" 
                                data-id="${intern.id}"
                                aria-label="View ${sanitizeHtml(intern.title)} details">
                            View
                        </button>
                        <button class="btn-action btn-edit" 
                                data-id="${intern.id}"
                                aria-label="Edit ${sanitizeHtml(intern.title)}">
                            Edit
                        </button>
                        <button class="btn-action btn-delete" 
                                data-id="${intern.id}"
                                aria-label="Delete ${sanitizeHtml(intern.title)}">
                            Delete
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

/**
 * Render certificate preview in modal
 * @param {Object} cert - Certificate object
 * @param {HTMLElement} container - Preview container
 */
export function renderCertificatePreview(cert, container) {
    if (!container || !cert) return;
    
    container.innerHTML = `
        <div class="preview-card">
            <h3>${sanitizeHtml(cert.title)}</h3>
            <p><strong>Issuer:</strong> ${sanitizeHtml(cert.issuer)}</p>
            <p><strong>Date:</strong> ${formatDate(cert.date, 'long')}</p>
            ${cert.link ? `
                <p><strong>Link:</strong> 
                    <a href="${sanitizeHtml(cert.link)}" target="_blank" rel="noopener noreferrer">
                        ${sanitizeHtml(cert.link)}
                    </a>
                </p>
            ` : ''}
            ${cert.notes ? `<p><strong>Notes:</strong> ${sanitizeHtml(cert.notes)}</p>` : ''}
        </div>
        <div style="margin-top: 1rem; padding: 1rem; background-color: #f0f9ff; border-radius: 8px;">
            <p style="color: #0369a1; font-weight: 500; margin-bottom: 0.5rem;">How it will appear:</p>
            <div class="cert__card" style="max-width: 350px;">
                <div class="cert__icon">🏆</div>
                <h3 class="cert__title">${sanitizeHtml(cert.title)}</h3>
                <p class="cert__issuer">${sanitizeHtml(cert.issuer)}</p>
                <p class="cert__date">${formatDate(cert.date, 'month-year')}</p>
                ${cert.notes ? `<p class="cert__notes">${sanitizeHtml(cert.notes)}</p>` : ''}
            </div>
        </div>
    `;
}

/**
 * Render internship preview in modal
 * @param {Object} intern - Internship object
 * @param {HTMLElement} container - Preview container
 */
export function renderInternshipPreview(intern, container) {
    if (!container || !intern) return;
    
    const duration = calculateDuration(intern.startDate, intern.endDate);
    const techArray = intern.tech ? intern.tech.split(',').map(t => t.trim()) : [];
    
    container.innerHTML = `
        <div class="preview-card">
            <h3>${sanitizeHtml(intern.title)}</h3>
            <p><strong>Organization:</strong> ${sanitizeHtml(intern.organization)}</p>
            <p><strong>Duration:</strong> 
                ${formatDate(intern.startDate, 'month-year')} - ${formatDate(intern.endDate, 'month-year')}
                ${duration ? `(${duration})` : ''}
            </p>
            <p><strong>Description:</strong> ${sanitizeHtml(intern.description)}</p>
            ${intern.tech ? `<p><strong>Technologies:</strong> ${sanitizeHtml(intern.tech)}</p>` : ''}
            ${intern.link ? `
                <p><strong>Link:</strong> 
                    <a href="${sanitizeHtml(intern.link)}" target="_blank" rel="noopener noreferrer">
                        ${sanitizeHtml(intern.link)}
                    </a>
                </p>
            ` : ''}
        </div>
        <div style="margin-top: 1rem; padding: 1rem; background-color: #f0f9ff; border-radius: 8px;">
            <p style="color: #0369a1; font-weight: 500; margin-bottom: 0.5rem;">How it will appear:</p>
            <article class="internship__card" style="max-width: 600px;">
                <div class="internship__header">
                    <h3 class="internship__title">${sanitizeHtml(intern.title)}</h3>
                    <p class="internship__org">${sanitizeHtml(intern.organization)}</p>
                </div>
                <p class="internship__duration">
                    ${formatDate(intern.startDate, 'month-year')} - ${formatDate(intern.endDate, 'month-year')}
                    ${duration ? `(${duration})` : ''}
                </p>
                <p class="internship__description">${sanitizeHtml(intern.description)}</p>
                ${techArray.length > 0 ? `
                    <div class="internship__tech">
                        ${techArray.map(tech => `<span class="tech__tag">${sanitizeHtml(tech)}</span>`).join('')}
                    </div>
                ` : ''}
            </article>
        </div>
    `;
}
