# Deployment Guide

## 🚀 Deploy Your Portfolio to Production

This guide covers multiple deployment options for your portfolio website.

---

## Option 1: Netlify (Recommended - Free & Easy)

### Why Netlify?
- ✅ Free tier available
- ✅ Automatic HTTPS
- ✅ Continuous deployment from Git
- ✅ Serverless functions support (for backend migration)
- ✅ Custom domain support

### Steps:

1. **Create a Netlify account**: https://netlify.com

2. **Push your code to GitHub**:
   ```powershell
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
   git push -u origin main
   ```

3. **Import to Netlify**:
   - Click "New site from Git"
   - Choose GitHub and select your repository
   - Build settings:
     - Build command: (leave empty)
     - Publish directory: `.` (root)
   - Click "Deploy site"

4. **Custom Domain** (Optional):
   - Go to Site settings → Domain management
   - Add your custom domain
   - Update DNS records as instructed

5. **Environment Variables** (for production auth):
   - Go to Site settings → Environment variables
   - Add your production credentials
   - See SECURITY.md for details

### Netlify Deploy Button

Add to your GitHub README:

```markdown
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/YOUR_USERNAME/portfolio)
```

---

## Option 2: Vercel (Great for Developers)

### Why Vercel?
- ✅ Excellent performance
- ✅ Free tier
- ✅ Serverless functions
- ✅ Edge network
- ✅ GitHub integration

### Steps:

1. **Install Vercel CLI**:
   ```powershell
   npm install -g vercel
   ```

2. **Deploy**:
   ```powershell
   # From your project directory
   vercel
   
   # Follow prompts
   # For production:
   vercel --prod
   ```

3. **Or use GitHub integration**:
   - Go to https://vercel.com
   - Import your GitHub repository
   - Deploy automatically on every push

### Vercel Configuration

Create `vercel.json`:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "**/*",
      "use": "@vercel/static"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/$1"
    }
  ]
}
```

---

## Option 3: GitHub Pages (Free Static Hosting)

### Why GitHub Pages?
- ✅ Completely free
- ✅ Integrates with GitHub
- ✅ Easy to set up
- ✅ Custom domain support

### Limitations:
- ⚠️ No serverless functions (admin requires backend elsewhere)
- ⚠️ Public repositories only (for free tier)

### Steps:

1. **Push to GitHub**:
   ```powershell
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**:
   - Go to repository Settings → Pages
   - Source: Deploy from branch
   - Branch: `main` / `root`
   - Save

3. **Access your site**:
   - URL: `https://YOUR_USERNAME.github.io/YOUR_REPO/`

4. **Custom Domain** (Optional):
   - Add a CNAME file with your domain
   - Update DNS records:
     ```
     Type: CNAME
     Name: www
     Value: YOUR_USERNAME.github.io
     ```

### Note on Admin Panel:
For GitHub Pages, you'll need to:
- Keep admin.html but implement backend elsewhere (Netlify Functions, etc.)
- Or use a different platform for the admin panel

---

## Option 4: Traditional Web Hosting (cPanel, etc.)

### For shared hosting with FTP/cPanel access:

1. **Connect via FTP**:
   - Use FileZilla or similar
   - Host: your-site.com
   - Username: (from hosting provider)
   - Password: (from hosting provider)

2. **Upload files**:
   - Upload all files to `public_html` or `www` directory
   - Maintain directory structure

3. **Set permissions**:
   - Files: 644
   - Directories: 755

4. **Access**:
   - Your site: `https://your-domain.com`
   - Admin: `https://your-domain.com/admin.html`

---

## Option 5: AWS S3 + CloudFront

### For scalable, professional hosting:

1. **Create S3 Bucket**:
   ```powershell
   aws s3 mb s3://your-portfolio-bucket
   ```

2. **Upload files**:
   ```powershell
   aws s3 sync . s3://your-portfolio-bucket --exclude ".git/*"
   ```

3. **Enable static website hosting**:
   - S3 Console → Properties → Static website hosting
   - Index: index.html
   - Error: index.html

4. **Set up CloudFront** (CDN):
   - Create distribution
   - Origin: Your S3 bucket
   - Enable HTTPS

5. **Custom domain**:
   - Add CNAME record in Route 53 or your DNS provider

---

## Pre-Deployment Checklist

Before deploying to production:

### 1. Security
- [ ] Remove hardcoded credentials from `js/admin.js`
- [ ] Implement server-side authentication
- [ ] Set up environment variables
- [ ] Review SECURITY.md

### 2. Content
- [ ] Update all personal information
- [ ] Add your real projects
- [ ] Add your certifications via admin panel
- [ ] Update contact information
- [ ] Test all links

### 3. Performance
- [ ] Optimize images (if you add any)
- [ ] Test on slow connections
- [ ] Check mobile performance

### 4. SEO
- [ ] Update meta descriptions
- [ ] Add Open Graph tags (optional)
- [ ] Create sitemap.xml (optional)
- [ ] Submit to Google Search Console

### 5. Testing
- [ ] Test on multiple browsers
- [ ] Test on mobile devices
- [ ] Verify all links work
- [ ] Test contact form
- [ ] Verify admin panel (if backend implemented)

---

## Post-Deployment

### Set Up Monitoring

**Google Analytics** (Optional):

Add to `<head>` in index.html:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Custom Domain Setup

1. **Buy a domain** (Namecheap, GoDaddy, Google Domains)

2. **Update DNS records**:
   ```
   Type: A
   Name: @
   Value: (your hosting IP)

   Type: CNAME
   Name: www
   Value: your-username.netlify.app (or your hosting)
   ```

3. **Wait for propagation** (up to 48 hours)

4. **Enable HTTPS** (automatic with Netlify/Vercel)

### Share Your Portfolio

Add to your profiles:
- GitHub profile README
- LinkedIn profile
- Resume/CV
- Email signature
- Twitter/X bio

---

## Continuous Deployment

### Automatic Deployment on Git Push

With Netlify or Vercel:

1. **Push to GitHub**:
   ```powershell
   git add .
   git commit -m "Update content"
   git push
   ```

2. **Automatic deploy** happens in ~1 minute

### GitHub Actions (Advanced)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy Portfolio

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Netlify
        uses: nwtgck/actions-netlify@v1.2
        with:
          publish-dir: '.'
          production-deploy: true
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

---

## Troubleshooting

### Site doesn't load
- Check build logs in hosting platform
- Verify file structure is correct
- Check for 404 errors in browser console

### Admin not working in production
- Admin requires backend authentication
- See SECURITY.md for implementation
- Consider keeping admin local-only for localStorage version

### CORS errors
- If using API: Configure CORS headers
- Check serverless function configuration

### Styles not loading
- Verify paths are relative (not absolute)
- Check build process didn't break paths
- Hard refresh browser (Ctrl+Shift+R)

---

## Recommended: Netlify + Serverless Backend

For a complete production setup:

1. **Deploy static site** to Netlify
2. **Create Netlify Functions** for admin API
3. **Use Fauna DB or MongoDB Atlas** for data storage
4. **Set environment variables** in Netlify dashboard
5. **Implement JWT authentication** (see SECURITY.md)

This gives you:
- Free hosting
- Serverless backend
- Proper authentication
- Database persistence
- Automatic HTTPS
- Global CDN

---

## Need Help?

- **Netlify Docs**: https://docs.netlify.com
- **Vercel Docs**: https://vercel.com/docs
- **GitHub Pages**: https://pages.github.com
- **Contact**: manjunathh6789@gmail.com

---

**Good luck with your deployment! 🚀**
