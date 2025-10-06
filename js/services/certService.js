/**
 * Certificate Service Module
 * Handles all certificate-related data operations with localStorage
 * 
 * Storage key: mh_certificates_v1
 * 
 * Data structure:
 * {
 *   id: number (timestamp),
 *   title: string,
 *   issuer: string,
 *   link: string (URL),
 *   date: string (YYYY-MM-DD),
 *   notes: string (optional tags/notes)
 * }
 */

const CERT_KEY = 'mh_certificates_v1';

/**
 * Seed data - initial certifications
 */
const SEED_CERTIFICATES = [
    {
        id: 1704067200000,
        title: 'Advanced Software Engineering Job Simulation',
        issuer: 'Walmart Global Tech (Forage)',
        link: 'https://www.linkedin.com/posts/manjunatha-h-826228357_walmartglobaltech-forage-softwareengineering-activity-7364302389996052481-2JUh?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFjYJJ4Beh7dKV1SJO700oKTD4Xz8zQp8Gs',
        date: '2024-01-01',
        notes: 'Software Engineering, Job Simulation, Walmart'
    },
    {
        id: 1737158400000,
        title: 'Accenture Nordics - Software Engineering Job Simulation',
        issuer: 'Accenture (Forage)',
        link: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/xhih9yFWsf6AYfngd/HNpZwZcuYwona2d8Y_xhih9yFWsf6AYfngd_AqWNPT73fRvCB5xye_1753356102271_completion_certificate.pdf',
        date: '2025-01-18',
        notes: 'Software Engineering, Job Simulation, Accenture'
    },
    {
        id: 1700000000000,
        title: 'Learning MySQL Development',
        issuer: 'LinkedIn Learning',
        link: 'https://www.linkedin.com/learning/certificates/949b190bc39ac894e628478282fac59b6c235c800abe9f15e4d66edfc51efa0e',
        date: '2023-11-15',
        notes: 'MySQL, Database, Backend Development'
    },
    {
        id: 1710000000000,
        title: 'Java Foundations Professional Certificate',
        issuer: 'JetBrains',
        link: 'https://www.linkedin.com/learning/certificates/8d5f38a030ac2fbd00c90b944285e9ac1fb5a91bac194f268df2c52bc92c6130',
        date: '2024-03-10',
        notes: 'Java, Programming, JetBrains'
    },
    {
        id: 1738368000000,
        title: 'Gen AI Academy',
        issuer: 'Google Cloud Skills Boost (Hack2Skill)',
        link: 'https://certificate.hack2skill.com/user/GenAI5-28M/2025H2S04GENAI-A01869',
        date: '2025-02-01',
        notes: 'Generative AI, Google Cloud, AI/ML'
    }
];

/**
 * Load all certificates from localStorage
 * If no data exists, seed with initial data
 * @returns {Array} Array of certificate objects
 */
export function loadCertificates() {
    try {
        const raw = localStorage.getItem(CERT_KEY);
        if (!raw) {
            // First time load - seed with initial data
            localStorage.setItem(CERT_KEY, JSON.stringify(SEED_CERTIFICATES));
            return [...SEED_CERTIFICATES];
        }
        return JSON.parse(raw);
    } catch (error) {
        console.error('Error loading certificates:', error);
        return [...SEED_CERTIFICATES];
    }
}

/**
 * Save certificates array to localStorage
 * @param {Array} list - Array of certificate objects
 */
export function saveCertificates(list) {
    try {
        localStorage.setItem(CERT_KEY, JSON.stringify(list));
    } catch (error) {
        console.error('Error saving certificates:', error);
        throw new Error('Failed to save certificates. Storage may be full.');
    }
}

/**
 * Add a new certificate
 * @param {Object} cert - Certificate object (without id)
 * @returns {Array} Updated certificates list
 */
export function addCertificate(cert) {
    const list = loadCertificates();
    const newCert = {
        ...cert,
        id: Date.now()
    };
    list.unshift(newCert); // Add to beginning
    saveCertificates(list);
    return list;
}

/**
 * Update an existing certificate
 * @param {number} id - Certificate ID
 * @param {Object} updated - Updated certificate data
 * @returns {Array} Updated certificates list
 */
export function updateCertificate(id, updated) {
    let list = loadCertificates();
    list = list.map(cert => 
        cert.id === id ? { ...cert, ...updated, id } : cert
    );
    saveCertificates(list);
    return list;
}

/**
 * Remove a certificate by ID
 * @param {number} id - Certificate ID to remove
 * @returns {Array} Updated certificates list
 */
export function removeCertificate(id) {
    const list = loadCertificates().filter(cert => cert.id !== id);
    saveCertificates(list);
    return list;
}

/**
 * Get a single certificate by ID
 * @param {number} id - Certificate ID
 * @returns {Object|null} Certificate object or null if not found
 */
export function getCertificateById(id) {
    const list = loadCertificates();
    return list.find(cert => cert.id === id) || null;
}

/**
 * Search certificates by query string
 * Searches in title, issuer, and notes fields
 * @param {string} query - Search query
 * @returns {Array} Filtered certificates list
 */
export function searchCertificates(query) {
    if (!query || query.trim() === '') {
        return loadCertificates();
    }
    
    const list = loadCertificates();
    const lowerQuery = query.toLowerCase();
    
    return list.filter(cert => 
        cert.title.toLowerCase().includes(lowerQuery) ||
        cert.issuer.toLowerCase().includes(lowerQuery) ||
        (cert.notes && cert.notes.toLowerCase().includes(lowerQuery))
    );
}

/**
 * BACKEND MIGRATION NOTE:
 * 
 * To replace localStorage with a backend API:
 * 
 * 1. Create these backend endpoints:
 *    - GET    /api/certificates       -> loadCertificates()
 *    - POST   /api/certificates       -> addCertificate(cert)
 *    - PUT    /api/certificates/:id   -> updateCertificate(id, updated)
 *    - DELETE /api/certificates/:id   -> removeCertificate(id)
 *    - GET    /api/certificates/:id   -> getCertificateById(id)
 *    - GET    /api/certificates/search?q=query -> searchCertificates(query)
 * 
 * 2. Replace localStorage operations with fetch() calls:
 * 
 *    export async function loadCertificates() {
 *        const response = await fetch('/api/certificates');
 *        if (!response.ok) throw new Error('Failed to load certificates');
 *        return await response.json();
 *    }
 * 
 *    export async function addCertificate(cert) {
 *        const response = await fetch('/api/certificates', {
 *            method: 'POST',
 *            headers: { 'Content-Type': 'application/json' },
 *            body: JSON.stringify(cert)
 *        });
 *        if (!response.ok) throw new Error('Failed to add certificate');
 *        return await response.json();
 *    }
 * 
 * 3. Add authentication headers to fetch calls:
 *    headers: {
 *        'Content-Type': 'application/json',
 *        'Authorization': `Bearer ${getAuthToken()}`
 *    }
 * 
 * 4. Update UI code to handle async operations (add await, try/catch)
 * 5. Implement proper error handling and loading states
 */
