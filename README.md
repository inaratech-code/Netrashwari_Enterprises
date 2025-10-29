# Netrashwari Enterprises - Portfolio Website

A modern, responsive multi-page portfolio website for Netrashwari Enterprises - a tile, cement, and construction materials selling company. Built with React, SCSS, and inspired by the clean, professional design of Laminar Tiles.

## 🌟 Features

- **Responsive Design**: Optimized for mobile, tablet, and desktop viewports
- **Hero Carousel**: Full-width image slideshow with smooth transitions
- **Product Categories**: Interactive grid showcasing Tiles, Cement, Bricks, Sanitary, and Construction Materials
- **Multi-page Navigation**: Home, About Us, Products, Gallery, and Contact pages
- **Modern UI/UX**: Clean white backgrounds, minimalistic navigation, professional typography
- **Accessibility**: Keyboard navigation, proper ARIA labels, alt tags for images
- **Performance**: Image lazy loading, optimized assets
- **Smooth Scrolling**: Enhanced user experience with smooth scroll behavior

## 📁 Project Structure

```
netrashwarienterprises/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Navbar.scss
│   │   ├── Footer.jsx
│   │   ├── Footer.scss
│   │   ├── HeroCarousel.jsx
│   │   └── HeroCarousel.scss
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Home.scss
│   │   ├── About.jsx
│   │   ├── About.scss
│   │   ├── Products.jsx
│   │   ├── Products.scss
│   │   ├── Gallery.jsx
│   │   ├── Gallery.scss
│   │   ├── Contact.jsx
│   │   └── Contact.scss
│   ├── styles/
│   │   ├── index.scss
│   │   └── App.scss
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd netrashwarienterprises
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:3000
```

### Build for Production

```bash
npm run build
```

The optimized production build will be created in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 🎨 Design System

### Color Palette

| Color | Hex Code | Usage |
|-------|----------|-------|
| Primary (Terracotta Red) | `#c8541f` | Primary buttons, links, accents |
| Primary Dark | `#a04017` | Hover states, emphasis |
| Primary Light | `#e07a4f` | Light accents |
| Text Primary | `#1a1a1a` | Main text content |
| Text Secondary | `#666666` | Secondary text, descriptions |
| Background Light | `#f8f8f8` | Section backgrounds |
| Border Color | `#e0e0e0` | Borders, dividers |
| Footer Background | `#2c2c2c` | Footer section |

### Typography

**Primary Font (Body Text):**
- Font Family: `Inter`
- Weights: 300, 400, 500, 600, 700
- Usage: Body text, navigation, descriptions

**Display Font (Headings):**
- Font Family: `Playfair Display`
- Weights: 600, 700
- Usage: Main headings, titles, hero text

### Responsive Breakpoints

| Device | Breakpoint | Description |
|--------|------------|-------------|
| Mobile | ≤ 600px | Smartphones |
| Tablet | 600px - 1024px | Tablets, small laptops |
| Desktop | ≥ 1024px | Desktop computers, large screens |

## 📱 Pages Overview

### Home Page
- Hero carousel with multiple slides
- Company introduction section
- Product categories grid (Tiles, Cement, Bricks, Sanitary, Construction Materials)
- Call-to-action sections

### About Us Page
- Company story and history
- Mission & Vision statements
- Core values grid
- Timeline of milestones
- Facility/showroom image

### Products Page
- Category filter tabs
- Product grid with images and descriptions
- Individual product cards
- Contact CTA section

### Gallery Page
- Project showcase grid
- Image modal for detailed viewing
- Categorized projects (Residential, Commercial)

### Contact Us Page
- Contact form (Name, Email, Message)
- Contact based information (Address, Phone, Email, Hours)
- Social media links
- Google Maps embed (update with actual location)

## 🖼️ Image Usage Guidelines

### Image Requirements
- **Hero Images**: 1920x750px minimum (full-width carousel)
- **Product Images**: 600x600px minimum (square aspect ratio recommended)
- **Gallery Images**: 800x600px minimum (4:3 aspect ratio recommended)
- **Category Cards**: 600x400px minimum

### Image Optimization
- Use WebP format when possible for better compression
- Compress images before uploading (recommended tools: TinyPNG, ImageOptim)
- All images should have descriptive alt text for accessibility
- Lazy loading is implemented for performance

### Replacing Placeholder Images
All placeholder images are currently sourced from Unsplash. Replace them with your actual product and project images:

1. **Hero Carousel**: Update images in `src/components/HeroCarousel.jsx` (slides array)
2. **Product Images**: Update in `src/pages/Products.jsx` and `src/pages/Home.jsx`
3. **Gallery Images**: Update in `src/pages/Gallery.jsx`
4. **About Page Facility**: Update in `src/pages/About.jsx`

## ⚙️ Configuration

### Updating Contact Information
Edit contact details in:
- `src/components/Footer.jsx` - Footer contact section
- `src/pages/Contact.jsx` - Contact page information线路

### Google Maps Embed
To add your actual location to the Contact page:
1. Go to Google Maps
2. Search for your business location
3. Click "Share" → "Embed a map"
4. Copy the iframe code
5. Replace the iframe in `src/pages/Contact.jsx` (map-section)

### Form Submission
Currently, the contact form shows an alert. To integrate with a backend:
1. Create an API endpoint for form submission
2. Update `handleSubmit` function in `src/pages/Contact.jsx`
3. Add form validation and error handling

## ♿ Accessibility Features

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Proper heading hierarchy
- Alt text for all images
- Focus indicators for keyboard users
- Screen reader friendly navigation

## 🎯 Performance Optimization

- Image lazy loading
- CSS and JavaScript code splitting
- Optimized build with Vite
- Responsive images
- Efficient re-renders with React hooks

## 📝 Customization Guide

### Changing Primary Color
Update CSS variable in `src/styles/index.scss`:
```scss
--primary-color: #c8541f; // Change to your brand color
```

### Modifying Company Information
- Update company name in `src/components/Navbar.jsx` and `src/components/Footer.jsx`
- Update founding year in hero carousel and About page
- Modify product categories as needed

### Adding New Pages
1. Create new component in `src/pages/`
2. Add route in `src/App.jsx`
3. Add navigation link in `src/components/Navbar.jsx`

## 🐛 Troubleshooting

### Images Not Loading
- Check image URLs are correct
- Ensure images are properly hosted
- Verify CORS settings if using external images

### Styling Issues
- Clear browser cache
- Run `npm run build` to rebuild styles
- Check browser console for SCSS compilation errors

### Routing Issues
- Ensure you're using React Router correctly
- Check that all routes are defined in `App.jsx`
- Verify BrowserRouter is wrapping the app in `main.jsx`

## 📄 License

This project is created for Netrashwari Enterprises. All rights reserved.

## 🤝 Support

For questions or support regarding this website, please contact:
- Email: info@netrashwari.com
- Phone: +1 (234) 567-890

---

**Built with ❤️ using React, SCSS, and Vite**

