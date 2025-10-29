# Netrashwari Enterprises - Design Guide

## Design Philosophy

This website is inspired by the clean, professional aesthetic of Laminar Tiles (laminartiles.com), with a focus on:

- **Clean minimalism**: White backgrounds with generous whitespace
- **Strong imagery**: Large, high-quality product and construction images
- **Professional typography**: Clear hierarchy and readability
- **Modern interactions**: Smooth transitions and hover effects
- **Mobile-first responsiveness**: Fluid layouts that work on all devices

## Color System

### Primary Colors

```scss
--primary-color: #c8541f;    // Terracotta/Brick Red - Main brand color
--primary-dark: #a04017;     // Darker shade for hover states
--primary-light: #e07a4f;    // Lighter shade for accents
```

**Usage:**
- Primary buttons
- Links and interactive elements
- Accent highlights
- Brand logo
- Active navigation states

### Text Colors

```scss
--text-primary: #1a1a1a;           // Main body text
--text-secondary: #666666;         // Secondary text, descriptions
--text-light: #ffffff;             // White text on dark backgrounds
--text-light-secondary: rgba(255, 255, 255, 0.8); // Light text with opacity
```

### Background Colors

```scss
--bg-light: #f8f8f8;      // Section backgrounds, card backgrounds
--bg-white: #ffffff;      // Main page background
--footer-bg: #2c2c2c;     // Footer dark background
```

### Neutral Colors

```scss
--border-color: #e0e0e0;  // Borders, dividers, subtle lines
```

## Typography

### Font Families

**Primary Font (Inter):**
- Used for: Body text, navigation, buttons, descriptions
- Weights: 300 (Light), 400 (Regular), 500 (Medium), 600 (Semi-Bold), 700 (Bold)
- Fallbacks: System font stack

**Display Font (Playfair Display):**
- Used for: Headings, hero text, section titles, company name
- Weights: 600 (Semi-Bold), 700 (Bold)
- Style: Serif, elegant

### Type Scale

| Element | Size | Weight | Line Height |
|---------|------|--------|-------------|
| H1 (Hero) | 3.5rem (56px) | 700 | 1.2 |
| H1 (Page) | 3rem (48px) | 700 | 1.2 |
| H2 | 2.5rem (40px) | 700 | 1.2 |
| H3 | 2rem (32px) | 600 | 1.3 |
| H4 | 1.5rem (24px) | 600 | 1.4 |
| Body Large | 1.1rem (17.6px) | 400 | 1.8 |
| Body | 1rem (16px) | 400 | 1.6 |
| Small | 0.95rem (15.2px) | 400 | 1.6 |

### Responsive Typography

- Mobile: Scale down by 0.85x
- Tablet: Scale down by 0.9x
- Desktop: Full size

## Layout System

### Container Widths

- **Full Width**: 100% viewport width
- **Content Container**: Max-width 1400px with 2rem padding
- **Text Container**: Max-width 1200px for optimal reading
- **Narrow Container**: Max-width 900px for focused content

### Spacing Scale

| Name | Value | Usage |
|------|-------|-------|
| XS | 0.5rem (8px) | Tight spacing |
| SM | 1rem (16px) | Default spacing |
| MD | 2rem (32px) | Section spacing |
| LG | 3rem (48px) | Large section spacing |
| XL | 4rem (64px) | Large section spacing |

### Grid System

**Product Grid:**
- Desktop: 3-4 columns (auto-fit, minmax 280-320px)
- Tablet: 2 columns
- Mobile: 1 column

**Category Grid:**
- Desktop: 3 columns
- Tablet: 2 columns
- Mobile: 1 column

## Components

### Navigation Bar

**Desktop:**
- Height: Auto (padding-based)
- Position: Fixed top
- Background: rgba(255, 255, 255, 0.95) with backdrop blur
- Shadow on scroll: 0 2px 20px rgba(0, 0, 0, 0.1)

**Mobile:**
- Hamburger menu
- Full-width dropdown
- Logo scales down

### Hero Carousel

- **Height**: 100vh (max 800px)
- **Transition**: Fade (1s ease-in-out)
- **Overlay**: rgba(0, 0, 0, 0.4)
- **Navigation**: Arrows + dots indicator
- **Auto-advance**: 5 seconds

### Product Cards

**Layout:**
- Border radius: 8px
- Shadow: 0 4px 15px rgba(0, 0, 0, 0.1)
- Hover: Lift 8px, shadow increases

**Image:**
- Aspect ratio: 16:9 or square
- Hover: Scale 1.1
- Overlay on hover: Primary color at 30% opacity

### Buttons

**Primary Button:**
- Background: Primary color
- Hover: Darker shade + lift
- Padding: 1rem 2.5rem
- Border radius: 4px

**Secondary Button:**
- Background: Transparent
- Border: 2px solid
- Hover: Fill background

## Responsive Breakpoints

```scss
// Mobile
@media (max-width: 600px) {
  // Single column layouts
  // Reduced font sizes
  // Stacked navigation
  // Full-width buttons
}

// Tablet
@media (min-width: 601px) and (max-width: 1024px) {
  // 2-column grids
  // Adjusted spacing
  // Tablet-optimized images
}

// Desktop
@media (min-width: 1025px) {
  // Multi-column grids
  // Full navigation menu
  // Larger hero sections
}
```

## Animation & Transitions

### Standard Transitions

- **Color changes**: 0.3s ease
- **Transform**: 0.3s ease (hover effects)
- **Opacity**: 0.3s ease
- **Scale (images)**: 0.5s ease

### Key Animations

**Fade In Up:**
- Used for: Hero content, page sections
- Duration: 0.8s ease-out
- Effect: Opacity 0 → 1, translateY(30px) → 0

**Scale In:**
- Used for: Modal content
- Duration: 0.3s ease
- Effect: Scale 0.9 → 1

## Image Guidelines

### Aspect Ratios

- **Hero Images**: 16:9 (1920x1080 recommended)
- **Product Images**: 1:1 square or 4:3
- **Gallery Images**: 4:3 or 16:9
- **Category Cards**: 3:2 or 4:3

### Image Sizes

**Desktop:**
- Hero: 1920px width
- Product: 600px width
- Gallery: 800px width

**Mobile:**
- All images: Max-width 100%
- Use srcset for responsive images

### Optimization

- Format: WebP with JPEG fallback
- Compression: 80-85% quality
- Lazy loading: Enabled for below-fold images
- Alt text: Required for all images

## Accessibility Standards

### Color Contrast

- Text on white: Minimum 4.5:1 ratio
- Large text: Minimum 3:1 ratio
- Interactive elements: Clear focus indicators

### Keyboard Navigation

- All interactive elements: Tab accessible
- Focus indicators: 2px solid primary color
- Skip links: Available for main content

### Screen Readers

- Semantic HTML: Proper heading hierarchy
- ARIA labels: For icons and interactive elements
- Alt text: Descriptive for all images
- Form labels: Associated with inputs

## Performance Targets

- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Time to Interactive**: < 3.5s
- **Image Loading**: Lazy load below fold
- **Bundle Size**: Optimized with code splitting

## Browser Support

- Chrome: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Edge: Latest 2 versions
- Mobile Safari: iOS 12+
- Chrome Mobile: Latest

## Design Principles

1. **Clarity First**: Information hierarchy is clear and intuitive
2. **Consistency**: Reusable components maintain visual consistency
3. **Whitespace**: Generous spacing preventsts visual clutter
4. **Imagery**: High-quality images are prioritized
5. **Performance**: Fast loading times enhance user experience
6. **Accessibility**: Usable by all users, regardless of ability

## Usage Examples

### Adding a New Product Category

```jsx
const newCategory = {
  id: 6,
  name: 'Hardware',
  image: '/images/hardware.jpg',
  description: 'Complete hardware solutions',
  link: '/products?category=hardware',
}
```

### Customizing Primary Color

```scss
// In src/styles/index.scss
:root {
  --primary-color: #your-color;
  --primary-dark: darken(#your-color, 10%);
  --primary-light: lighten(#your-color, 10%);
}
```

### Adding a New Page

1. Create page component in `src/pages/`
2. Add route in `src/App.jsx`
3. Add navigation link in `src/components/Navbar.jsx`
4. Follow existing page structure and styling patterns

---

**Last Updated**: 2025
**Version**: 1.0.0

