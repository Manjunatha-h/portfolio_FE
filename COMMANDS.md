# Useful Commands Reference

Quick reference for common tasks with your portfolio.

---

## 🚀 Starting the Server

### Python (Simple & Built-in)
```powershell
# Start server on port 8000
python -m http.server 8000

# Start server on different port
python -m http.server 3000
```

### Node.js http-server
```powershell
# Install globally (one time)
npm install -g http-server

# Start server
npx http-server -p 8000

# Start server with auto-open browser
npx http-server -p 8000 -o

# Start with custom host
npx http-server -p 8000 -a localhost
```

### Using package.json scripts
```powershell
# Start development server (opens browser)
npm run dev

# Start server (doesn't open browser)
npm start

# Preview (same as dev)
npm run preview
```

---

## 🔍 Browser Developer Tools

### Open DevTools
- **Windows/Linux**: `F12` or `Ctrl + Shift + I`
- **Mac**: `Cmd + Option + I`

### Useful Console Commands

```javascript
// View all certificates
console.table(JSON.parse(localStorage.getItem('mh_certificates_v1')))

// View all internships
console.table(JSON.parse(localStorage.getItem('mh_internships_v1')))

// Clear all admin data (logout)
localStorage.removeItem('mh_admin_token')

// Clear all portfolio data (reset to seed)
localStorage.clear()
// Then refresh the page

// Check if logged in
console.log(localStorage.getItem('mh_admin_token') ? 'Logged in' : 'Logged out')

// View localStorage size
console.log('Storage used:', JSON.stringify(localStorage).length, 'bytes')
```

---

## 📝 Git Commands

### Initialize Repository
```powershell
# Initialize git
git init

# Add all files
git add .

# First commit
git commit -m "Initial commit: Complete portfolio website"

# Add remote (replace with your URL)
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git

# Push to GitHub
git push -u origin main
```

### Daily Workflow
```powershell
# Check status
git status

# Add changes
git add .

# Commit with message
git commit -m "Update: [describe your changes]"

# Push to remote
git push

# Pull latest changes
git pull
```

### Useful Git Commands
```powershell
# View commit history
git log --oneline

# Create new branch
git checkout -b feature-name

# Switch branches
git checkout main

# Merge branch
git merge feature-name

# Undo last commit (keep changes)
git reset --soft HEAD~1

# View remote URL
git remote -v
```

---

## 🔐 Admin Panel Commands

### Access Admin
```
URL: http://localhost:8000/admin.html
Email: manjunathh6789@gmail.com
Password: Manju@2006
```

### Admin Actions (via browser console)
```javascript
// Force logout
localStorage.removeItem('mh_admin_token')
location.reload()

// Check admin token
console.log(localStorage.getItem('mh_admin_token'))

// Manual login (dev only - not secure!)
localStorage.setItem('mh_admin_token', btoa('manjunathh6789@gmail.com|' + Date.now()))
location.reload()
```

---

## 🧹 Cleanup Commands

### Clear Browser Data
```javascript
// In browser console
localStorage.clear()
sessionStorage.clear()
location.reload()
```

### Reset to Default Data
```javascript
// Clear localStorage
localStorage.clear()

// Refresh page (will re-seed with default data)
location.reload()
```

---

## 🔧 Debugging Commands

### Check for Errors
```javascript
// In browser console - check for errors
console.error.bind(console)

// Monitor localStorage changes
const originalSetItem = localStorage.setItem
localStorage.setItem = function(key, value) {
    console.log('localStorage.setItem:', key, value)
    originalSetItem.apply(this, arguments)
}
```

### Test Data Operations
```javascript
// Test adding certificate
import { addCertificate } from './js/services/certService.js'
addCertificate({
    title: 'Test Certificate',
    issuer: 'Test Org',
    link: 'https://example.com',
    date: '2024-01-01',
    notes: 'Testing'
})
```

---

## 📦 NPM Commands

### Initialize Project
```powershell
# Create package.json (if not exists)
npm init -y
```

### Install Development Dependencies
```powershell
# Install http-server
npm install -g http-server

# Install development tools
npm install --save-dev prettier eslint
```

### Run Scripts
```powershell
# Run development server
npm run dev

# Run production build (if configured)
npm run build
```

---

## 🚢 Deployment Commands

### Netlify CLI
```powershell
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize site
netlify init

# Deploy to draft
netlify deploy

# Deploy to production
netlify deploy --prod

# Open Netlify dashboard
netlify open
```

### Vercel CLI
```powershell
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod

# Open Vercel dashboard
vercel --open
```

### Git Deployment
```powershell
# Push to trigger auto-deploy (Netlify/Vercel)
git add .
git commit -m "Deploy: [description]"
git push
```

---

## 🔍 Testing Commands

### Lighthouse (Performance Audit)
```powershell
# Install Lighthouse CLI
npm install -g lighthouse

# Run audit
lighthouse http://localhost:8000 --view

# Run for specific category
lighthouse http://localhost:8000 --only-categories=performance
```

### Accessibility Testing
```powershell
# Install axe-cli
npm install -g @axe-core/cli

# Run accessibility audit
axe http://localhost:8000
```

---

## 💾 Backup Commands

### Backup localStorage Data
```javascript
// In browser console - Export data to JSON
const backup = {
    certificates: localStorage.getItem('mh_certificates_v1'),
    internships: localStorage.getItem('mh_internships_v1'),
    timestamp: new Date().toISOString()
}
console.log(JSON.stringify(backup, null, 2))
// Copy the output and save to a file
```

### Restore from Backup
```javascript
// Paste your backup object
const backup = {
    certificates: '[...]',
    internships: '[...]'
}

// Restore
localStorage.setItem('mh_certificates_v1', backup.certificates)
localStorage.setItem('mh_internships_v1', backup.internships)
location.reload()
```

---

## 🛠️ Maintenance Commands

### Check File Sizes
```powershell
# Windows PowerShell
Get-ChildItem -Recurse | Where-Object {!$_.PSIsContainer} | Measure-Object -Property Length -Sum

# Show files sorted by size
Get-ChildItem -Recurse -File | Sort-Object Length -Descending | Select-Object Name, Length
```

### Count Lines of Code
```powershell
# Windows PowerShell - Count lines in all JS files
(Get-Content .\js\*.js -Raw).Split("`n").Count

# Count lines in all files
(Get-Content .\* -Include *.html,*.css,*.js -Recurse -Raw).Split("`n").Count
```

---

## 🔒 Security Commands

### Generate Secure Random String (for secrets)
```powershell
# PowerShell - Generate random secret
[Convert]::ToBase64String((1..64 | ForEach-Object { Get-Random -Maximum 256 }))
```

```javascript
// Node.js - Generate random secret
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### Generate Password Hash
```javascript
// Install bcrypt
npm install bcryptjs

// Generate hash
node -e "const bcrypt = require('bcryptjs'); bcrypt.hash('Manju@2006', 10, (err, hash) => console.log(hash))"
```

---

## 📊 Analytics Commands

### View Page Performance
```javascript
// In browser console
console.log('Page load time:', performance.timing.loadEventEnd - performance.timing.navigationStart, 'ms')

// View all performance entries
console.table(performance.getEntriesByType('navigation'))
```

---

## 🎨 Quick Customization

### Change Primary Color
```javascript
// In browser console - Test different colors
document.documentElement.style.setProperty('--color-primary', '#ff6b6b')
```

### Test Responsive Breakpoints
```javascript
// In browser console
window.addEventListener('resize', () => {
    console.log('Window width:', window.innerWidth)
})
```

---

## 📱 Mobile Testing

### Test on Mobile Device (same network)
```powershell
# Find your computer's IP address
ipconfig

# Look for "IPv4 Address" (e.g., 192.168.1.100)
# Start server
python -m http.server 8000

# On mobile device, navigate to:
# http://192.168.1.100:8000
```

---

## 🆘 Troubleshooting Commands

### Clear All Caches
```javascript
// In browser console
localStorage.clear()
sessionStorage.clear()
caches.keys().then(keys => keys.forEach(key => caches.delete(key)))
location.reload(true)
```

### Reset Everything
```powershell
# Delete node_modules (if exists)
Remove-Item -Recurse -Force node_modules

# Clear npm cache
npm cache clean --force

# Reinstall
npm install
```

---

## 📋 Useful Shortcuts

### VS Code
- `Ctrl + /` - Toggle comment
- `Alt + Shift + F` - Format document
- `Ctrl + P` - Quick file open
- `Ctrl + Shift + P` - Command palette
- `F12` - Go to definition

### Browser
- `Ctrl + Shift + R` - Hard refresh (clear cache)
- `Ctrl + Shift + Delete` - Clear browsing data
- `Ctrl + U` - View page source
- `Ctrl + Shift + C` - Inspect element

---

## 🔗 Quick Links

```
Portfolio: http://localhost:8000
Admin: http://localhost:8000/admin.html
GitHub: https://github.com/Manjunatha-h
LinkedIn: https://www.linkedin.com/in/manjunatha-h-826228357
```

---

**Save this file for quick reference! 📌**
