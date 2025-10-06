/**
 * Configuration Template for Backend Migration
 * 
 * INSTRUCTIONS:
 * 1. Copy this file to config.local.js (or keep as config.js)
 * 2. Add config.local.js to .gitignore
 * 3. Fill in your production values
 * 4. Import in your serverless functions or backend
 * 
 * ⚠️ NEVER COMMIT THIS FILE WITH REAL CREDENTIALS TO PUBLIC REPOS!
 */

// Development Configuration (for local testing)
export const DEV_CONFIG = {
    // Admin credentials (DEV ONLY - use environment variables in production)
    admin: {
        email: 'manjunathh6789@gmail.com',
        // For production: store bcrypt hash in environment variable
        passwordHash: '$2a$10$...' // Replace with actual bcrypt hash
    },

    // JWT Configuration
    jwt: {
        secret: 'dev-secret-key-change-in-production', // CHANGE THIS!
        expiresIn: '24h',
        issuer: 'portfolio-admin',
        audience: 'portfolio-app'
    },

    // Database (when migrating from localStorage)
    database: {
        // MongoDB example
        mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio',
        
        // PostgreSQL example
        // pgUri: process.env.DATABASE_URL,
        
        // Collections/Tables
        collections: {
            certificates: 'certificates',
            internships: 'internships',
            users: 'users'
        }
    },

    // CORS Settings
    cors: {
        allowedOrigins: [
            'http://localhost:8000',
            'http://127.0.0.1:8000',
            'https://your-domain.com' // Add your production domain
        ],
        credentials: true
    },

    // Rate Limiting
    rateLimit: {
        windowMs: 15 * 60 * 1000, // 15 minutes
        maxRequests: 100,
        loginMaxAttempts: 5 // Max login attempts per window
    },

    // Session Configuration
    session: {
        secret: 'session-secret-change-in-production', // CHANGE THIS!
        maxAge: 24 * 60 * 60 * 1000, // 24 hours
        secure: true, // Set to true in production (HTTPS)
        httpOnly: true,
        sameSite: 'strict'
    }
};

// Production Configuration (use environment variables)
export const PROD_CONFIG = {
    admin: {
        email: process.env.ADMIN_EMAIL,
        passwordHash: process.env.ADMIN_PASSWORD_HASH
    },

    jwt: {
        secret: process.env.JWT_SECRET,
        expiresIn: '24h',
        issuer: 'portfolio-admin',
        audience: 'portfolio-app'
    },

    database: {
        mongoUri: process.env.MONGODB_URI,
        collections: {
            certificates: 'certificates',
            internships: 'internships',
            users: 'users'
        }
    },

    cors: {
        allowedOrigins: process.env.ALLOWED_ORIGINS?.split(',') || [],
        credentials: true
    },

    rateLimit: {
        windowMs: 15 * 60 * 1000,
        maxRequests: 100,
        loginMaxAttempts: 5
    },

    session: {
        secret: process.env.SESSION_SECRET,
        maxAge: 24 * 60 * 60 * 1000,
        secure: true,
        httpOnly: true,
        sameSite: 'strict'
    }
};

// Export configuration based on environment
const isDevelopment = process.env.NODE_ENV !== 'production';
export const config = isDevelopment ? DEV_CONFIG : PROD_CONFIG;

// API Endpoints Configuration
export const API_ENDPOINTS = {
    // Authentication
    login: '/api/admin/login',
    logout: '/api/admin/logout',
    verify: '/api/admin/verify',

    // Certificates
    certificates: {
        list: '/api/certificates',
        create: '/api/certificates',
        update: (id) => `/api/certificates/${id}`,
        delete: (id) => `/api/certificates/${id}`,
        get: (id) => `/api/certificates/${id}`,
        search: '/api/certificates/search'
    },

    // Internships
    internships: {
        list: '/api/internships',
        create: '/api/internships',
        update: (id) => `/api/internships/${id}`,
        delete: (id) => `/api/internships/${id}`,
        get: (id) => `/api/internships/${id}`,
        search: '/api/internships/search'
    }
};

// Validation Rules
export const VALIDATION_RULES = {
    certificate: {
        title: { minLength: 3, maxLength: 200, required: true },
        issuer: { minLength: 2, maxLength: 200, required: true },
        link: { isUrl: true, required: true },
        date: { isDate: true, required: true },
        notes: { maxLength: 500, required: false }
    },

    internship: {
        title: { minLength: 3, maxLength: 200, required: true },
        organization: { minLength: 2, maxLength: 200, required: true },
        startDate: { isDate: true, required: true },
        endDate: { isDate: true, required: true },
        description: { minLength: 10, maxLength: 2000, required: true },
        tech: { maxLength: 500, required: false },
        link: { isUrl: true, required: false }
    }
};

// Feature Flags
export const FEATURES = {
    enableRegistration: false, // Disable user registration (admin only)
    enablePublicApi: false, // Allow public read access without auth
    enableSearch: true,
    enablePreview: true,
    enableAnalytics: false // Set to true to enable Google Analytics
};

/**
 * EXAMPLE USAGE IN BACKEND:
 * 
 * // In your serverless function or Express app
 * import { config, API_ENDPOINTS } from './config.js';
 * 
 * const adminEmail = config.admin.email;
 * const jwtSecret = config.jwt.secret;
 * 
 * // Validate against rules
 * import { VALIDATION_RULES } from './config.js';
 * 
 * function validateCertificate(cert) {
 *     const rules = VALIDATION_RULES.certificate;
 *     // Apply validation logic
 * }
 */

/**
 * ENVIRONMENT VARIABLES NEEDED IN PRODUCTION:
 * 
 * Required:
 * - ADMIN_EMAIL
 * - ADMIN_PASSWORD_HASH (bcrypt hash)
 * - JWT_SECRET (64+ random characters)
 * - SESSION_SECRET (64+ random characters)
 * 
 * Optional:
 * - MONGODB_URI (if using MongoDB)
 * - DATABASE_URL (if using PostgreSQL)
 * - ALLOWED_ORIGINS (comma-separated list)
 * - NODE_ENV=production
 * 
 * Generate secrets with:
 * node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
 */
