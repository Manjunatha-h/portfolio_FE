# Quick Start Guide

## 🚀 Get Your Portfolio Running in 3 Minutes

### Step 1: Open in a Local Server

Your portfolio uses ES6 modules, which require a local server (not `file://` URLs).

**Choose ONE method:**

#### Method A: Python (Easiest if you have Python)
```powershell
# Open PowerShell in the portfolio folder
python -m http.server 8000
```

#### Method B: Node.js http-server
```powershell
# Install globally (one time)
npm install -g http-server

# Run server
npx http-server -p 8000
```

#### Method C: VS Code Live Server
1. Install "Live Server" extension in VS Code
2. Right-click `index.html` → "Open with Live Server"

### Step 2: View the Portfolio

Open your browser and go to:
```
http://localhost:8000
```

### Step 3: Access Admin Panel

1. Navigate to: `http://localhost:8000/admin.html`
2. Login with dev credentials:
   - **Email**: `manjunathh6789@gmail.com`
   - **Password**: `Manju@2006`

## ✅ What You Should See

### Public Portfolio
- Clean, professional homepage with hero section
- About section with education
- Skills with progress bars
- 3 project cards
- 1 pre-loaded internship (IBM SkillBuild)
- 5 pre-loaded certifications
- Contact form and social links

### Admin Panel
- Login screen
- Dashboard with two tabs:
  - **Certifications**: Manage certificates
  - **Internships**: Manage internships
- Add/Edit/Delete functionality
- Preview feature

## 🎯 Try These Features

1. **Search Certifications**: Use the search box on the public portfolio
2. **Add a Certificate**: Go to admin → Certifications → "+ Add Certificate"
3. **Preview**: Fill the form and click "Preview" before saving
4. **Edit**: Click "Edit" on any item in the admin table
5. **Delete**: Click "Delete" (with confirmation dialog)
6. **View Changes**: Open the public portfolio - changes appear instantly!

## 🐛 Troubleshooting

### "CORS error" or modules not loading?
- Make sure you're using a local server (not opening HTML directly)
- Try a different browser
- Check browser console for specific errors

### Can't login to admin?
- Verify credentials are correct (case-sensitive)
- Check `js/admin.js` for the `DEV_ADMIN` object
- Clear localStorage: Open browser console and run `localStorage.clear()`

### Styles not loading?
- Hard refresh: `Ctrl + Shift + R` (or `Cmd + Shift + R` on Mac)
- Check file paths are correct
- Look for 404 errors in browser console

### Changes not persisting?
- Check if cookies/localStorage is enabled in your browser
- Try incognito/private mode
- Check browser privacy settings

## 📝 Quick Customization

### Change Colors
Edit `css/styles.css`:
```css
:root {
    --color-primary: #2563eb;  /* Change this to your preferred color */
}
```

### Update Content
Edit `index.html` to change:
- Your name and introduction
- About section text
- Education details
- Skills
- Projects
- Contact information

### Modify Seeded Data
Edit these files before first run:
- `js/services/certService.js` → `SEED_CERTIFICATES` array
- `js/services/internService.js` → `SEED_INTERNSHIPS` array

## 🚀 Next Steps

1. **Customize the content** to match your profile
2. **Add your own projects** and certifications via admin panel
3. **Test on mobile** devices for responsiveness
4. **Read README.md** for deployment instructions
5. **Read SECURITY.md** before publishing to production

## 📞 Need Help?

- Check the main **README.md** for detailed documentation
- Review **SECURITY.md** for security best practices
- Open browser console (F12) to see error messages
- Contact: manjunathh6789@gmail.com

---

**You're all set! 🎉**

Start customizing your portfolio and add your achievements through the admin panel!
