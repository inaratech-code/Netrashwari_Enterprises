# Quick Start Guide

## Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   The site will open at `http://localhost:3000`

3. **Build for Production**
   ```bash
   npm run build
   ```

## Key Customizations

### Update Company Information

**Logo & Company Name:**
- `src/components/Navbar.jsx` - Line 32-33
- `src/components/Footer.jsx` - Line 15

**Contact Details:**
- `src/components/Footer.jsx` - Contact section
- `src/pages/Contact.jsx` - Contact information

**Founding Year:**
- `src/components/HeroCarousel.jsx` - Hero slide text
- `src/pages/About.jsx` - Timeline section

### Replace Placeholder Images

**Hero Carousel Images:**
```jsx
// src/components/HeroCarousel.jsx
const slides = [
  {
    image: '/your-images/hero-1.jpg', // Update this
    title: 'Your Title',
    subtitle: 'Your Subtitle',
  },
  // ... more slides
]
```

**Product Images:**
- Update image URLs in `src/pages/Products.jsx`
- Update category images in `src/pages/Home.jsx`

**Gallery Images:**
- Update in `src/pages/Gallery.jsx`

### Update Google Maps Location

1. Go to [Google Maps](https://www.google.com/maps)
2. Search for your business address
3. Click "Share" → "Embed a map"
4. Copy the iframe code
5. Replace in `src/pages/Contact.jsx` (around line 175)

### Change Primary Color

Edit `src/styles/index.scss`:
```scss
:root {
  --primary-color: #your-color; // Change this
  --primary-dark: #your-dark-color;
}
```

### Add/Remove Product Categories

Edit `src/pages/Home.jsx` - `categories` array (around line 4)
Edit `src/pages/Products.jsx` - `categories` and `products` arrays

## Project Structure Overview

```
src/
├── components/     # Reusable components (Navbar, Footer, HeroCarousel)
├── pages/         # Page components (Home, About, Products, Gallery, Contact)
├── styles/        # Global styles and CSS variables
└── App.jsx        # Main app component with routing
```

## Common Commands

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run lint         # Check for linting errors
```

## Next Steps

1. ✅ Replace all placeholder images with your actual product photos
2. ✅ Update contact information throughout the site
3. ✅ Configure Google Maps with your location
4. ✅ Customize colors to match your brand (if different)
5. ✅ Set up form submission backend (currently shows alert)
6. ✅ Add your actual social media links
7. ✅ Test on multiple devices and browsers
8. ✅ Deploy to your hosting platform

## Troubleshooting

**Port already in use?**
- Change port in `vite.config.js` or use `npm run dev -- --port 3001`

**Images not loading?**
- Check image paths are correct
- Ensure images are in `public/` folder or use full URLs

**Styles not applying?**
- Clear browser cache
- Restart dev server
- Check console for SCSS errors

## Support

For detailed documentation, see:
- `README.md` - Full project documentation
- `DESIGN_GUIDE.md` - Design system and guidelines

---

**Ready to launch!** 🚀

