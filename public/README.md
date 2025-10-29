# Public Assets

This folder contains static assets that are served directly by the web server.

## Logo Files

Place your logo files here:
- `logo.jpg` - Main company logo (JPG format)
- `logo.png` - Alternative logo (PNG format with transparency)

## Usage

The navbar component is configured to use `/logo.jpg` by default. If you want to use a different file:

1. Add your logo file to this folder
2. Update the `src` attribute in `src/components/Navbar.jsx` if needed

## Recommended Logo Specifications

- **Format**: JPG, PNG, or SVG
- **Size**: At least 200px wide
- **Aspect Ratio**: Horizontal (wider than tall) works best
- **Background**: Transparent (PNG) or white/light (JPG)
- **File Size**: Under 100KB for optimal loading

## Current Logo

The navbar is currently looking for: `logo.jpg`
