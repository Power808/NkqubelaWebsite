# Nkqubela Website - HTML/Tailwind CSS/JavaScript Version

This is a converted version of the Nkqubela Technologies website, using only **HTML**, **Tailwind CSS**, and **vanilla JavaScript** (no React, no Next.js, no build process required).

## 📁 File Structure

```
converted/
├── index.html          # Home page
├── speakers.html       # Speakers page
├── schedules.html      # Schedules page
├── blog.html           # Blog page
├── contact.html        # Contact page
├── documentation.html  # Documentation page
├── styles.css          # Custom CSS styles
├── common.js           # Shared JavaScript functionality
└── README.md           # This file
```

## 🚀 How to Run

Simply open any HTML file in your web browser. No build process or server required!

### Option 1: Direct File Opening
1. Navigate to the `converted` folder
2. Double-click `index.html` to open it in your default browser

### Option 2: Local Server (Recommended)
For better performance and to avoid CORS issues with images:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server -p 8000

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## ✨ Features

### Implemented
- ✅ **Responsive Design** - Works on desktop, tablet, and mobile
- ✅ **Dark Mode** - Toggle between light and dark themes (persists in localStorage)
- ✅ **Mobile Menu** - Slide-in navigation for mobile devices
- ✅ **Sticky Header** - Header becomes sticky on scroll
- ✅ **Smooth Animations** - AOS (Animate On Scroll) library integrated
- ✅ **Sign In/Sign Up Modals** - Authentication UI (frontend only)
- ✅ **Scroll to Top Button** - Appears when scrolling down
- ✅ **Custom Tailwind Configuration** - All custom colors, fonts, and utilities from the original

### Technologies Used
- **HTML5** - Semantic markup
- **Tailwind CSS** - Utility-first CSS framework (via CDN)
- **Vanilla JavaScript** - No frameworks, pure JS
- **AOS Library** - Scroll animations
- **Iconify** - Icon library
- **Google Fonts** - DM Sans font family

## 🎨 Customization

### Colors
All custom colors are defined in the Tailwind config within `common.js`:
- Primary: `#2F73F2`
- Secondary: `#102C46`
- Dark Mode: `#011120`
- And many more...

### Fonts
The website uses **DM Sans** from Google Fonts. To change the font:
1. Update the Google Fonts link in each HTML file
2. Modify the `font-family` in `styles.css`

### Layout
- Container max-width: `75rem` (1200px)
- Responsive breakpoints follow Tailwind's default breakpoints

## 📝 Key Differences from Next.js Version

| Feature | Next.js Version | HTML Version |
|---------|----------------|--------------|
| Routing | Next.js Router | Standard HTML links |
| Images | Next.js Image component | Standard `<img>` tags |
| Components | React Components | HTML with shared JS |
| Styling | Tailwind + CSS Modules | Tailwind CDN + Custom CSS |
| Build Process | Required | Not required |
| Server | Node.js | Any web server or none |

## 🔧 Maintenance

### Adding a New Page
1. Create a new HTML file (e.g., `newpage.html`)
2. Copy the structure from an existing page
3. Add the page link to the navigation in `common.js` (in the `getHeaderHTML()` function)
4. Customize the content

### Modifying Shared Components
- **Header/Footer**: Edit the `getHeaderHTML()` and `getFooterHTML()` functions in `common.js`
- **Styles**: Edit `styles.css` for custom CSS or modify the Tailwind config in `common.js`
- **JavaScript**: Add new functions to `common.js` or create separate JS files

## 🌐 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ⚠️ IE11 (not supported - uses modern JavaScript)

## 📦 Dependencies (CDN)

All dependencies are loaded via CDN, no npm install required:
- Tailwind CSS: `https://cdn.tailwindcss.com`
- AOS: `https://unpkg.com/aos@2.3.1/dist/aos.css` & `.js`
- Iconify: `https://code.iconify.design/3/3.1.0/iconify.min.js`
- Google Fonts: DM Sans

## 🎯 Next Steps

To complete the conversion, you may want to:
1. Copy all images from `../public/images/` to the converted folder
2. Add actual content to each page (currently has placeholders)
3. Implement form submission handlers for contact and auth forms
4. Add more sections to match the original Next.js version
5. Optimize images for web

## 📄 License

Same as the original Nkqubela Technologies website.

## 🤝 Contributing

Feel free to improve this conversion by:
- Adding missing sections
- Improving accessibility
- Optimizing performance
- Fixing bugs

---

**Note**: This is a static HTML version. For dynamic features (user authentication, database, etc.), you'll need to integrate with a backend API.
