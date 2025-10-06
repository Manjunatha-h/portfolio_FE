# Manjunatha H - Personal Portfolio Website

A clean, minimal, professional personal portfolio website built with vanilla HTML, CSS, and JavaScript (ES6 modules). Features a complete admin interface for managing certifications and internships with localStorage persistence.

## 🌟 Features

### Public Portfolio
- **Responsive Design** - Optimized for desktop and mobile devices
- **Smooth Scrolling** - Enhanced navigation experience
- **Dynamic Content** - Certifications and internships loaded from localStorage
- **Search Functionality** - Filter certifications in real-time
- **Accessible** - Semantic HTML, ARIA attributes, keyboard navigation
- **Contact Form** - Client-side validation with mailto fallback

### Admin Interface
- **Secure Login** - Protected admin panel (dev credentials included)
- **Certification Management** - Add, edit, delete, and preview certificates
- **Internship Management** - Full CRUD operations for internships
- **Real-time Preview** - See how content will appear before saving
- **Persistent Storage** - All data stored in localStorage
- **Responsive Admin UI** - Works on all devices

## 🚀 Quick Start

### Option 1: No Build Tool (Simplest)

1. **Clone or download the project**
2. **Open in a local server** (required for ES6 modules):

   ```powershell
   # Using Python
   python -m http.server 8000
   
   # Using Node.js http-server
   npx http-server -p 8000
   
   # Using PHP
   php -S localhost:8000
   ```

3. **Open in browser**: `http://localhost:8000`

### Option 2: Using VS Code Live Server

1. Install the "Live Server" extension in VS Code
2. Right-click `index.html` → "Open with Live Server"

## 📁 Project Structure

```
portfolio/
├── index.html              # Main portfolio page
├── admin.html             # Admin panel
├── css/
│   ├── styles.css         # Main styles
│   └── admin.css          # Admin panel styles
├── js/
│   ├── main.js           # Main site functionality
│   ├── admin.js          # Admin panel logic
│   ├── renderers.js      # UI rendering functions
│   ├── utils.js          # Utility functions
│   └── services/
│       ├── certService.js    # Certificate data service
│       └── internService.js  # Internship data service
└── README.md
```

## 🔐 Admin Access

### Development Credentials

**⚠️ SECURITY WARNING: These credentials are for DEVELOPMENT ONLY!**

- **Email**: `manjunathh6789@gmail.com`
- **Password**: `Manju@2006`

### Accessing Admin Panel

1. Navigate to: `http://localhost:8000/admin.html`
2. Login with the development credentials
3. Manage certifications and internships

### Admin Features

**Certifications Tab:**
- ➕ Add new certificates
- ✏️ Edit existing certificates
- 🗑️ Delete certificates
- 👁️ Preview before saving
- 🔗 Link to certificate URLs

**Internships Tab:**
- ➕ Add new internships
- ✏️ Edit existing internships
- 🗑️ Delete internships
- 👁️ View full details
- 📅 Duration calculation
- 🏷️ Technology tags

## 💾 Data Storage

### Current Implementation (localStorage)

All data is stored in browser localStorage:
- **Key for Certificates**: `mh_certificates_v1`
- **Key for Internships**: `mh_internships_v1`
- **Admin Token**: `mh_admin_token`

### Seeded Data

The portfolio comes pre-loaded with:
- ✅ 5 certifications (from Walmart, Accenture, LinkedIn Learning, JetBrains, Google Cloud)
- ✅ 1 internship (IBM SkillBuild)

### Data Persistence

- Data persists across browser sessions
- Stored locally in the browser
- No server required for basic functionality
- Changes reflect immediately on the public portfolio

## 🔄 Migrating to a Backend

### Why Migrate?

For production use, you should implement:
1. **Server-side authentication** - Secure credential storage
2. **Database storage** - Reliable, scalable data storage
3. **API endpoints** - RESTful API for CRUD operations
4. **Multi-device sync** - Access from any device

### Recommended Backend API Endpoints

```
Authentication:
POST   /api/admin/login              -> Returns JWT token

Certificates:
GET    /api/certificates             -> Load all certificates
POST   /api/certificates             -> Add new certificate
PUT    /api/certificates/:id         -> Update certificate
DELETE /api/certificates/:id         -> Delete certificate
GET    /api/certificates/search?q=   -> Search certificates

Internships:
GET    /api/internships              -> Load all internships
POST   /api/internships              -> Add new internship
PUT    /api/internships/:id          -> Update internship
DELETE /api/internships/:id          -> Delete internship
```

### Migration Steps

1. **Set up backend** (Node.js/Express, Python/Flask, etc.)

2. **Replace service functions** in `certService.js` and `internService.js`:

   ```javascript
   // Example: Replace localStorage with API calls
   export async function loadCertificates() {
       const response = await fetch('/api/certificates', {
           headers: {
               'Authorization': `Bearer ${getAuthToken()}`
           }
       });
       if (!response.ok) throw new Error('Failed to load');
       return await response.json();
   }
   
   export async function addCertificate(cert) {
       const response = await fetch('/api/certificates', {
           method: 'POST',
           headers: {
               'Content-Type': 'application/json',
               'Authorization': `Bearer ${getAuthToken()}`
           },
           body: JSON.stringify(cert)
       });
       if (!response.ok) throw new Error('Failed to add');
       return await response.json();
   }
   ```

3. **Update admin login** in `admin.js`:

   ```javascript
   async function login(email, password) {
       const response = await fetch('/api/admin/login', {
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
   }
   ```

4. **Add async/await** to UI code and handle loading states

5. **Implement error handling** for network failures

### Serverless Options

**Recommended Platforms:**
- **Vercel** - Serverless functions, easy deployment
- **Netlify** - Netlify Functions, forms handling
- **AWS Lambda** - Full AWS ecosystem
- **Firebase** - Real-time database, authentication

**Example: Netlify Function**

Create `netlify/functions/certificates.js`:

```javascript
exports.handler = async (event) => {
    // Connect to database
    // Implement CRUD operations
    // Return JSON response
};
```

## 🔒 Security Best Practices

### ⚠️ CRITICAL: Never Commit Secrets

**DO NOT commit these to public repositories:**
- ❌ Admin passwords
- ❌ API keys
- ❌ Database credentials
- ❌ JWT secret keys
- ❌ `.env` files with secrets

### Production Security Checklist

- [ ] Remove hardcoded credentials from `admin.js`
- [ ] Implement server-side authentication
- [ ] Use environment variables for secrets
- [ ] Enable HTTPS (SSL/TLS)
- [ ] Implement rate limiting
- [ ] Add CSRF protection
- [ ] Sanitize all inputs
- [ ] Use secure password hashing (bcrypt, argon2)
- [ ] Implement JWT token expiration
- [ ] Add refresh token mechanism
- [ ] Enable CORS properly
- [ ] Log authentication attempts
- [ ] Add account lockout after failed attempts

### Environment Variables (Production)

Create `.env` file (add to `.gitignore`):

```env
ADMIN_EMAIL=manjunathh6789@gmail.com
ADMIN_PASSWORD_HASH=<bcrypt_hash_here>
JWT_SECRET=<random_secret_key>
DATABASE_URL=<your_database_url>
```

Access in your backend:

```javascript
const adminEmail = process.env.ADMIN_EMAIL;
const passwordHash = process.env.ADMIN_PASSWORD_HASH;
```

## 🚀 Deployment

### GitHub Pages (Static Site)

```powershell
# 1. Create GitHub repository
# 2. Push code
# 3. Go to Settings > Pages
# 4. Select branch and save
```

**Note**: Admin features require backend for production use.

### Netlify

```powershell
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

### Vercel

```powershell
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

### Traditional Hosting (cPanel, FTP)

1. Upload all files to public_html or www directory
2. Ensure file permissions are correct
3. Access via your domain

## 🎨 Customization

### Colors

Edit CSS variables in `css/styles.css`:

```css
:root {
    --color-primary: #2563eb;        /* Main accent color */
    --color-primary-dark: #1e40af;   /* Darker shade */
    --color-primary-light: #3b82f6;  /* Lighter shade */
    --color-text: #1f2937;           /* Main text color */
    --color-text-light: #6b7280;     /* Secondary text */
}
```

### Content

**Update personal information** in `index.html`:
- Name and branding
- About section text
- Education details
- Skills and expertise
- Projects
- Contact information

**Seeded data** can be modified in:
- `js/services/certService.js` → `SEED_CERTIFICATES`
- `js/services/internService.js` → `SEED_INTERNSHIPS`

## 🧪 Testing

### Manual Testing Checklist

**Public Portfolio:**
- [ ] Navigation works on desktop
- [ ] Mobile menu functions correctly
- [ ] All sections scroll smoothly
- [ ] Certifications display correctly
- [ ] Internships render properly
- [ ] Search filters certificates
- [ ] Contact form validates input
- [ ] External links open in new tab
- [ ] Keyboard navigation works
- [ ] Responsive on mobile devices

**Admin Panel:**
- [ ] Login works with correct credentials
- [ ] Login rejects incorrect credentials
- [ ] Can add new certificate
- [ ] Can edit existing certificate
- [ ] Can delete certificate
- [ ] Certificate preview works
- [ ] Can add new internship
- [ ] Can edit existing internship
- [ ] Can delete internship
- [ ] Internship preview works
- [ ] Changes reflect on public page
- [ ] Logout works correctly

### Browser Testing

Test on:
- ✅ Chrome/Edge (Chromium)
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## ♿ Accessibility Features

- Semantic HTML5 elements
- ARIA labels and roles
- Keyboard navigation support
- Focus visible states
- Alt text for meaningful images
- Screen reader announcements
- Color contrast compliance

## 🐛 Troubleshooting

### ES6 Modules Not Working

**Issue**: "CORS error" or modules not loading

**Solution**: Must use a local server (not `file://` protocol)

```powershell
# Use one of these:
python -m http.server 8000
npx http-server -p 8000
```

### localStorage Not Persisting

**Issue**: Data disappears on refresh

**Solution**: 
- Check browser privacy settings
- Ensure cookies/storage is enabled
- Try a different browser
- Check browser console for errors

### Admin Login Not Working

**Issue**: Cannot log in with provided credentials

**Solution**:
- Verify credentials in `js/admin.js` (DEV_ADMIN object)
- Check browser console for errors
- Clear localStorage and try again
- Ensure JavaScript is enabled

### Styles Not Loading

**Issue**: Page appears unstyled

**Solution**:
- Check file paths are correct
- Verify CSS files exist in `css/` folder
- Check browser console for 404 errors
- Hard refresh (Ctrl+Shift+R)

## 📄 License

© 2025 Manjunatha H. All rights reserved.

This portfolio is personal property. Feel free to use the code structure as inspiration for your own portfolio, but please don't use the personal content, branding, or credentials.

## 📞 Contact

- **Email**: manjunathh6789@gmail.com
- **WhatsApp**: +91 7676557800
- **GitHub**: [@Manjunatha-h](https://github.com/Manjunatha-h)
- **LinkedIn**: [Manjunatha H](https://www.linkedin.com/in/manjunatha-h-826228357)

---

**Built with ❤️ using vanilla HTML, CSS, and JavaScript**

No frameworks. No dependencies. Just clean, modern web development.
