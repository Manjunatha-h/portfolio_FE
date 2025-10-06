# Security Guide for Portfolio Website

## 🚨 CRITICAL SECURITY WARNINGS

### Current Implementation: DEVELOPMENT ONLY

This portfolio uses **client-side authentication** with **hardcoded credentials**. This is **NOT SECURE** for production use!

**Current Dev Credentials** (in `js/admin.js`):
```javascript
const DEV_ADMIN = {
    email: 'manjunathh6789@gmail.com',
    password: 'Manju@2006'
};
```

## ⚠️ Before Publishing to Production

### 1. Remove Hardcoded Credentials

**DO NOT** publish the site with hardcoded passwords in the JavaScript files!

**What to do:**
- Delete or comment out the `DEV_ADMIN` object in `js/admin.js`
- Implement server-side authentication (see below)
- Never commit `.env` files or config files with secrets to Git

### 2. Implement Server-Side Authentication

Client-side authentication is easily bypassed. You MUST implement server-side auth.

#### Option A: Serverless Function (Recommended for this project)

**Using Netlify Functions:**

Create `netlify/functions/login.js`:

```javascript
const bcrypt = require('bcryptjs');

exports.handler = async (event) => {
    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, body: 'Method Not Allowed' };
    }

    const { email, password } = JSON.parse(event.body);

    // Get credentials from environment variables
    const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
    const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH;

    // Verify email
    if (email !== ADMIN_EMAIL) {
        return {
            statusCode: 401,
            body: JSON.stringify({ error: 'Invalid credentials' })
        };
    }

    // Verify password
    const isValid = await bcrypt.compare(password, ADMIN_PASSWORD_HASH);
    
    if (!isValid) {
        return {
            statusCode: 401,
            body: JSON.stringify({ error: 'Invalid credentials' })
        };
    }

    // Generate JWT token
    const jwt = require('jsonwebtoken');
    const token = jwt.sign(
        { email, role: 'admin' },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
    );

    return {
        statusCode: 200,
        body: JSON.stringify({ token })
    };
};
```

**Set environment variables in Netlify dashboard:**
```
ADMIN_EMAIL=manjunathh6789@gmail.com
ADMIN_PASSWORD_HASH=$2a$10$... (bcrypt hash)
JWT_SECRET=your-random-secret-key-here
```

**Update `js/admin.js`:**

```javascript
// Remove DEV_ADMIN object entirely!

async function login(email, password) {
    try {
        const response = await fetch('/.netlify/functions/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        if (response.ok) {
            const { token } = await response.json();
            localStorage.setItem(TOKEN_KEY, token);
            return true;
        }
        return false;
    } catch (error) {
        console.error('Login error:', error);
        return false;
    }
}
```

#### Option B: Traditional Backend Server

**Using Node.js + Express:**

```javascript
// server.js
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const app = express();

app.use(express.json());

app.post('/api/admin/login', async (req, res) => {
    const { email, password } = req.body;

    // Get from environment variables
    if (email !== process.env.ADMIN_EMAIL) {
        return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isValid = await bcrypt.compare(password, process.env.ADMIN_PASSWORD_HASH);
    
    if (!isValid) {
        return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
        { email, role: 'admin' },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
    );

    res.json({ token });
});

app.listen(3000);
```

### 3. Generate Secure Password Hash

**Never store plain text passwords!**

```javascript
// Generate hash (run once, locally)
const bcrypt = require('bcryptjs');
const hash = await bcrypt.hash('Manju@2006', 10);
console.log(hash);
// Output: $2a$10$... (use this in environment variables)
```

### 4. Secure the API Endpoints

Protect all admin API endpoints with JWT verification:

```javascript
// Middleware to verify JWT
function verifyToken(req, res, next) {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
        return res.status(401).json({ error: 'No token provided' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ error: 'Invalid token' });
    }
}

// Protected route
app.post('/api/certificates', verifyToken, async (req, res) => {
    // Only accessible with valid JWT token
    // Add certificate to database
});
```

## 🔐 Security Best Practices Checklist

### Before Deployment

- [ ] Remove all hardcoded credentials from JavaScript files
- [ ] Implement server-side authentication
- [ ] Use environment variables for all secrets
- [ ] Generate strong, random JWT secret key
- [ ] Hash passwords with bcrypt (minimum 10 rounds)
- [ ] Add `.env` to `.gitignore`
- [ ] Never commit `.env` files to Git
- [ ] Use HTTPS (SSL/TLS) for all production traffic
- [ ] Implement rate limiting on login endpoint
- [ ] Add CSRF protection
- [ ] Sanitize all user inputs
- [ ] Implement JWT token expiration
- [ ] Add refresh token mechanism
- [ ] Log all authentication attempts
- [ ] Implement account lockout after failed attempts

### Production Environment Variables

Set these in your hosting platform (Netlify, Vercel, etc.):

```env
# Admin Authentication
ADMIN_EMAIL=manjunathh6789@gmail.com
ADMIN_PASSWORD_HASH=$2a$10$... (bcrypt hash - generate this!)
JWT_SECRET=<random-64-char-string>

# Database (if migrating from localStorage)
DATABASE_URL=<your-database-connection-string>

# CORS
ALLOWED_ORIGINS=https://yoursite.com

# Session
SESSION_SECRET=<random-64-char-string>
```

### Generating Secure Secrets

```powershell
# Generate random secret (PowerShell)
[Convert]::ToBase64String((1..64 | ForEach-Object { Get-Random -Maximum 256 }))

# Or use Node.js
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

## 🛡️ Additional Security Measures

### 1. Rate Limiting

Prevent brute-force attacks:

```javascript
const rateLimit = require('express-rate-limit');

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // 5 attempts
    message: 'Too many login attempts, please try again later'
});

app.post('/api/admin/login', loginLimiter, loginHandler);
```

### 2. HTTPS Only

Ensure all traffic uses HTTPS:

```javascript
// Redirect HTTP to HTTPS
app.use((req, res, next) => {
    if (req.header('x-forwarded-proto') !== 'https') {
        res.redirect(`https://${req.header('host')}${req.url}`);
    } else {
        next();
    }
});
```

### 3. Content Security Policy

Add CSP headers:

```javascript
app.use((req, res, next) => {
    res.setHeader(
        'Content-Security-Policy',
        "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline';"
    );
    next();
});
```

### 4. Input Validation

Always validate and sanitize inputs:

```javascript
const validator = require('validator');

function validateCertificate(cert) {
    if (!cert.title || cert.title.length > 200) {
        throw new Error('Invalid title');
    }
    
    if (!validator.isURL(cert.link)) {
        throw new Error('Invalid URL');
    }
    
    if (!validator.isISO8601(cert.date)) {
        throw new Error('Invalid date');
    }
    
    // Sanitize
    cert.title = validator.escape(cert.title);
    cert.issuer = validator.escape(cert.issuer);
    
    return cert;
}
```

### 5. Database Security

If migrating to a database:

- Use parameterized queries (prevent SQL injection)
- Implement proper access controls
- Encrypt sensitive data at rest
- Regular backups
- Use connection pooling
- Limit database user permissions

Example with parameterized query:

```javascript
// ✅ SAFE - Parameterized query
db.query('SELECT * FROM certs WHERE id = ?', [certId]);

// ❌ UNSAFE - SQL injection vulnerability
db.query(`SELECT * FROM certs WHERE id = ${certId}`);
```

## 📋 Deployment Security Checklist

When deploying to production:

1. **Code Review**
   - [ ] Search for hardcoded passwords/secrets
   - [ ] Check for console.log with sensitive data
   - [ ] Verify all API endpoints are protected
   - [ ] Ensure error messages don't leak information

2. **Environment Setup**
   - [ ] All secrets in environment variables
   - [ ] Strong, unique passwords
   - [ ] Random JWT secret (64+ characters)
   - [ ] Database credentials secured
   - [ ] HTTPS certificate installed

3. **Testing**
   - [ ] Test authentication flow
   - [ ] Verify token expiration
   - [ ] Check rate limiting works
   - [ ] Test with invalid credentials
   - [ ] Verify CORS settings

4. **Monitoring**
   - [ ] Set up error logging
   - [ ] Monitor failed login attempts
   - [ ] Alert on suspicious activity
   - [ ] Regular security audits

## 🆘 What to Do If Credentials Are Compromised

If you accidentally commit credentials to Git:

1. **Immediately change all passwords**
2. **Rotate all API keys and secrets**
3. **Remove credentials from Git history:**

```powershell
# Remove file from Git history
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch js/admin.js" \
  --prune-empty --tag-name-filter cat -- --all

# Force push (WARNING: rewrites history)
git push origin --force --all
```

4. **Regenerate all tokens and secrets**
5. **Check logs for unauthorized access**
6. **Consider the repository compromised**

## 📚 Additional Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [JWT Best Practices](https://tools.ietf.org/html/rfc8725)
- [Node.js Security Checklist](https://nodejs.org/en/docs/guides/security/)
- [MDN Web Security](https://developer.mozilla.org/en-US/docs/Web/Security)

---

**Remember**: Security is not a one-time setup. It requires ongoing vigilance and updates!
