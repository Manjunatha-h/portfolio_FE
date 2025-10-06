/**
 * Internship Service Module
 * Handles all internship-related data operations with localStorage
 * 
 * Storage key: mh_internships_v1
 * 
 * Data structure:
 * {
 *   id: number (timestamp),
 *   title: string,
 *   organization: string,
 *   startDate: string (YYYY-MM-DD),
 *   endDate: string (YYYY-MM-DD),
 *   description: string,
 *   tech: string (comma-separated),
 *   link: string (URL, optional)
 * }
 */

const INTERN_KEY = 'mh_internships_v1';

/**
 * Seed data - initial internships
 */
const SEED_INTERNSHIPS = [
    {
        id: 1735689600000,
        title: 'Frontend Web Development Intern',
        organization: 'IBM SkillBuild (in collaboration with Edunet Foundation)',
        startDate: '2024-12-01',
        endDate: '2025-01-31',
        description: 'Gained hands-on experience through project-based learning. Enhanced technical and professional skills via SkillsBuild platform. Worked under guidance of mentors and industry experts. Earned certification from AICTE and Edunet Foundation.',
        tech: 'HTML, CSS, JavaScript, React',
        link: ''
    }
];

/**
 * Load all internships from localStorage
 * If no data exists, seed with initial data
 * @returns {Array} Array of internship objects
 */
export function loadInternships() {
    try {
        const raw = localStorage.getItem(INTERN_KEY);
        if (!raw) {
            // First time load - seed with initial data
            localStorage.setItem(INTERN_KEY, JSON.stringify(SEED_INTERNSHIPS));
            return [...SEED_INTERNSHIPS];
        }
        return JSON.parse(raw);
    } catch (error) {
        console.error('Error loading internships:', error);
        return [...SEED_INTERNSHIPS];
    }
}

/**
 * Save internships array to localStorage
 * @param {Array} list - Array of internship objects
 */
export function saveInternships(list) {
    try {
        localStorage.setItem(INTERN_KEY, JSON.stringify(list));
    } catch (error) {
        console.error('Error saving internships:', error);
        throw new Error('Failed to save internships. Storage may be full.');
    }
}

/**
 * Add a new internship
 * @param {Object} intern - Internship object (without id)
 * @returns {Array} Updated internships list
 */
export function addInternship(intern) {
    const list = loadInternships();
    const newIntern = {
        ...intern,
        id: Date.now()
    };
    list.unshift(newIntern); // Add to beginning
    saveInternships(list);
    return list;
}

/**
 * Update an existing internship
 * @param {number} id - Internship ID
 * @param {Object} updated - Updated internship data
 * @returns {Array} Updated internships list
 */
export function updateInternship(id, updated) {
    let list = loadInternships();
    list = list.map(intern => 
        intern.id === id ? { ...intern, ...updated, id } : intern
    );
    saveInternships(list);
    return list;
}

/**
 * Remove an internship by ID
 * @param {number} id - Internship ID to remove
 * @returns {Array} Updated internships list
 */
export function removeInternship(id) {
    const list = loadInternships().filter(intern => intern.id !== id);
    saveInternships(list);
    return list;
}

/**
 * Get a single internship by ID
 * @param {number} id - Internship ID
 * @returns {Object|null} Internship object or null if not found
 */
export function getInternshipById(id) {
    const list = loadInternships();
    return list.find(intern => intern.id === id) || null;
}

/**
 * Search internships by query string
 * Searches in title, organization, description, and tech fields
 * @param {string} query - Search query
 * @returns {Array} Filtered internships list
 */
export function searchInternships(query) {
    if (!query || query.trim() === '') {
        return loadInternships();
    }
    
    const list = loadInternships();
    const lowerQuery = query.toLowerCase();
    
    return list.filter(intern => 
        intern.title.toLowerCase().includes(lowerQuery) ||
        intern.organization.toLowerCase().includes(lowerQuery) ||
        intern.description.toLowerCase().includes(lowerQuery) ||
        (intern.tech && intern.tech.toLowerCase().includes(lowerQuery))
    );
}

/**
 * BACKEND MIGRATION NOTE:
 * 
 * To replace localStorage with a backend API:
 * 
 * 1. Create these backend endpoints:
 *    - GET    /api/internships       -> loadInternships()
 *    - POST   /api/internships       -> addInternship(intern)
 *    - PUT    /api/internships/:id   -> updateInternship(id, updated)
 *    - DELETE /api/internships/:id   -> removeInternship(id)
 *    - GET    /api/internships/:id   -> getInternshipById(id)
 *    - GET    /api/internships/search?q=query -> searchInternships(query)
 * 
 * 2. Replace localStorage operations with fetch() calls:
 * 
 *    export async function loadInternships() {
 *        const response = await fetch('/api/internships');
 *        if (!response.ok) throw new Error('Failed to load internships');
 *        return await response.json();
 *    }
 * 
 *    export async function addInternship(intern) {
 *        const response = await fetch('/api/internships', {
 *            method: 'POST',
 *            headers: { 'Content-Type': 'application/json' },
 *            body: JSON.stringify(intern)
 *        });
 *        if (!response.ok) throw new Error('Failed to add internship');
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
