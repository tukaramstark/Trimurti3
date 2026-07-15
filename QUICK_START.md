# Quick Start Guide - Trimurti College Website

Get the modern Trimurti College website up and running in minutes.

## 📋 Prerequisites

- Web browser (Chrome, Firefox, Safari, or Edge latest version)
- Text editor (VS Code recommended)
- Python 3 or Node.js (for local development server)

## 🚀 Getting Started

### Option 1: Open Directly (Quickest)
```bash
# On Windows
start index.html

# On Mac
open index.html

# On Linux
firefox index.html
```

### Option 2: Local Development Server (Recommended)

**Using Python 3:**
```bash
cd /path/to/project
python3 -m http.server 8000
# Visit: http://localhost:8000
```

**Using Python 2:**
```bash
python -m SimpleHTTPServer 8000
# Visit: http://localhost:8000
```

**Using Node.js (http-server):**
```bash
npm install -g http-server
http-server
# Visit: http://localhost:8080
```

**Using VS Code Live Server:**
1. Install "Live Server" extension
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. Browser opens automatically

## 📁 Project Structure

```
Trimurti3/
├── index.html              # Homepage - Start here!
├── pages/                  # Sub-pages
│   ├── about.html
│   ├── departments.html
│   ├── admissions.html
│   ├── academics.html
│   ├── facilities.html
│   ├── gallery.html
│   └── contact.html
├── assets/
│   ├── css/               # All stylesheets
│   │   ├── styles.css     # Main styles (1400+ lines)
│   │   ├── animations.css # Animations
│   │   └── responsive.css # Responsive design
│   ├── js/                # All JavaScript
│   │   ├── main.js        # Core functionality
│   │   ├── navigation.js  # Menu handling
│   │   ├── animations.js  # Scroll animations
│   │   └── form.js        # Form validation
│   └── images/            # Add images here
├── README.md              # Full documentation
├── DESIGN_GUIDE.md        # Design system
└── MODERNIZATION_SUMMARY.md # What's new
```

## 🎨 Design Highlights

### Colors
- **Primary**: Emerald Green (#0F7C5C)
- **Accent**: Orange (#FF6B35)
- **Background**: White (#FFFFFF)
- **Text**: Dark (#1A1A1A)

### Fonts
- **Body**: Inter (Google Fonts)
- **Headings**: Manrope (Google Fonts)

### Features
- ✨ Smooth animations on scroll
- 📱 Fully responsive (mobile, tablet, desktop)
- ♿ Accessible (WCAG 2.1 AA)
- ⚡ Fast loading
- 🎭 Premium design with glassmorphism

## 🔧 Common Customizations

### Change Primary Color
Edit `assets/css/styles.css`:
```css
:root {
  --primary: #0F7C5C;           /* Change this */
  --primary-dark: #0A5C47;      /* And this */
  --primary-light: #1BA580;     /* And this */
}
```

### Change Hero Title
Edit `index.html` (search for "hero-title"):
```html
<h1 class="hero-title animate-fade-in">Welcome to Trimurti College</h1>
```

### Add New Section
1. Copy an existing section (e.g., features-section)
2. Change the ID and class names
3. Update content
4. Add CSS styling in `assets/css/styles.css`
5. Add responsive rules in `assets/css/responsive.css`

### Update Navigation Links
Edit `index.html` in the navbar:
```html
<li><a href="your-link.html" class="nav-link">Link Name</a></li>
```

### Replace Images
1. Place new images in `assets/images/`
2. Update HTML `src` attribute:
```html
<img src="assets/images/your-image.jpg" alt="Description">
```

### Change Fonts
Edit `index.html` Google Fonts link:
```html
<!-- Replace with your chosen fonts -->
<link href="https://fonts.googleapis.com/css2?family=YOUR_FONT" rel="stylesheet">
```

## 📱 Mobile Testing

### Desktop Browser Dev Tools
1. Press F12 to open DevTools
2. Click mobile icon (or press Ctrl+Shift+M)
3. Select device (iPhone, Pixel, etc.)
4. Test responsiveness

### On Actual Devices
1. Find your computer's IP address:
   ```bash
   ipconfig  # Windows
   ifconfig # Mac/Linux
   ```
2. On mobile device, visit: `http://YOUR_IP:8000`
3. Test all interactions

## 🧪 Testing Checklist

- [ ] All navigation links work
- [ ] Mobile menu opens/closes
- [ ] Buttons are clickable
- [ ] Images load
- [ ] Animations play smoothly
- [ ] No console errors (F12)
- [ ] Responsive on mobile (375px)
- [ ] Responsive on tablet (768px)
- [ ] Responsive on desktop (1024px+)
- [ ] Forms are accessible

## 📊 Performance Check

### Check Speed
1. Open DevTools (F12)
2. Go to Lighthouse tab
3. Click "Generate Report"
4. Check scores

### Target Metrics
- Performance: 90+
- Accessibility: 95+
- Best Practices: 90+
- SEO: 90+

## 🚀 Deployment

### To Netlify (Easiest)
1. Push to GitHub
2. Visit netlify.com
3. Click "New Site from Git"
4. Connect GitHub repo
5. Deploy!

### To Vercel
1. Push to GitHub
2. Visit vercel.com
3. Click "New Project"
4. Import GitHub repo
5. Deploy!

### To Traditional Hosting
1. Upload files via FTP/SFTP
2. Ensure all paths are correct
3. Test in production
4. Point domain DNS

## ⚠️ Common Issues

### Images Not Showing?
- Check file path is correct
- Use absolute paths: `/assets/images/name.jpg`
- Check file permissions
- Verify file format is supported

### Styles Not Applying?
- Clear browser cache (Ctrl+Shift+Delete)
- Check CSS file is linked
- Open DevTools, check CSS tab
- Look for syntax errors (F12)

### Menu Not Working on Mobile?
- Check JavaScript console (F12)
- Verify `navigation.js` is loaded
- Test on different mobile device
- Try different browser

### Animations Stuttering?
- Close other browser tabs
- Check GPU acceleration enabled
- Reduce other animations
- Check browser hardware support

## 📚 Resources

### Documentation
- `README.md` - Full project documentation
- `DESIGN_GUIDE.md` - Design system details
- `MODERNIZATION_SUMMARY.md` - What changed
- Code comments in CSS/JS files

### External Resources
- [MDN Web Docs](https://developer.mozilla.org)
- [CSS Tricks](https://css-tricks.com)
- [Google Fonts](https://fonts.google.com)
- [Font Awesome Icons](https://fontawesome.com)
- [Web Accessibility](https://www.w3.org/WAI/)

## 🎯 Next Steps

1. **Test**: Open site, check all pages, test on mobile
2. **Customize**: Update colors, fonts, content
3. **Add Images**: Replace placeholder images with real ones
4. **Deploy**: Push to GitHub or hosting provider
5. **Monitor**: Check analytics, user feedback

## ✅ Verification Steps

Make sure everything is working:

```
✓ Open index.html - loads without errors
✓ Navigate to each page - all links work
✓ Mobile menu - opens and closes smoothly
✓ Responsive - looks good on all sizes
✓ Performance - page loads quickly
✓ Accessibility - keyboard navigation works
✓ Animations - smooth, no stuttering
```

## 📞 Getting Help

### If Something Breaks
1. Check browser console (F12 > Console)
2. Check file paths in HTML/CSS
3. Clear browser cache
4. Try different browser
5. Read error messages carefully

### Common Error Messages
- "Failed to load resource" → File path issue
- "Uncaught syntax error" → JavaScript error
- "404 Not Found" → File missing or wrong path
- "CORS error" → Local file issue, use server

## 🎓 Learning

### Want to Learn More?
1. Explore CSS files - well-commented
2. Check JavaScript functions
3. Inspect HTML structure
4. Play with CSS variables
5. Test animations

### Recommended Learning
- CSS Grid & Flexbox
- CSS Variables
- JavaScript DOM manipulation
- Responsive design principles
- Web accessibility (WCAG)

## 💡 Pro Tips

1. **Use VS Code**: Better for development
2. **Install extensions**: Live Server, CSS Peek, etc.
3. **Keep backups**: Before making changes
4. **Test often**: During development
5. **Use DevTools**: Learn to use F12 effectively
6. **Read comments**: Understand existing code
7. **Ask questions**: Don't be afraid to explore

## 🎉 You're Ready!

The site is production-ready. Make it your own!

### Remember
- All code is vanilla HTML/CSS/JavaScript
- No dependencies or build tools needed
- Works in all modern browsers
- Mobile-first responsive design
- WCAG 2.1 AA accessible

Enjoy your modern, premium Trimurti College website! 🎓

---

**Need help?** Check README.md or DESIGN_GUIDE.md for detailed information.

**Version**: 1.0  
**Last Updated**: July 2026
