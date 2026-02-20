# Re-Leaf - Eco-Friendly Sanitation Solutions

A modern, fully-animated website for Re-Leaf portable sanitation solutions with vibrant green theme and smooth scroll animations.

## Features

- **Responsive Design**: Mobile-first approach with Tailwind CSS v4
- **Smooth Animations**: Scroll-triggered reveals, animated counters, and hover effects
- **Single Page Application**: All content on one optimized homepage
- **High-Quality Images**: 6 professional product and lifestyle images
- **Green Theme**: Vibrant green color scheme inspired by Re-Leaf logo
- **Interactive Components**: Animated counters, hover cards, scroll animations

## Sections

- **Hero**: Eye-catching banner with animated stats and CTA buttons
- **About**: Mission, values, and why choose Re-Leaf
- **Impact Stats**: Animated counters showing key metrics
- **Products**: 4 product categories with hover animations and images
- **Services**: 6 comprehensive service offerings with icons
- **Testimonials**: Client quotes and ratings
- **Contact**: Contact form with multiple channels
- **CTA**: Final call-to-action section

## Project Structure

```
/app
  page.tsx              # Main homepage (all sections)
  layout.tsx            # Root layout
  globals.css           # Global styles, colors, and animations

/components
  header.tsx            # Navigation header
  footer.tsx            # Footer
  animated-counter.tsx  # Animated number counter
  scroll-reveal.tsx     # Scroll animation wrapper
  hover-card-product.tsx # Interactive product card

/public/images
  releaf-logo.png       # Re-Leaf logo
  hero-banner.jpg       # Hero section background
  bio-tank.jpg          # Bio-tank product image
  event-setup.jpg       # Event setup image
  construction-site.jpg # Construction site image
  recycling-process.jpg # Recycling process image
  about-background.jpg  # About section image
```

## Getting Started

1. **Install dependencies**:
   ```bash
   pnpm install
   ```

2. **Run development server**:
   ```bash
   pnpm dev
   ```

3. **Build for production**:
   ```bash
   pnpm build
   pnpm start
   ```

## Customization

### Colors
Edit the CSS variables in `/app/globals.css` (lines 91-125) to change colors. The primary green is currently set to `oklch(0.48 0.24 141.5)`.

### Images
Replace images in `/public/images/`:
- Hero banner: 1920x1080px recommended
- Product images: 800x600px recommended

### Content
Edit text content directly in `/app/page.tsx` by modifying the string values in each section.

### Animations
Customize animation timing in `/app/globals.css` @keyframes sections (lines 6-90).

## Components

**AnimatedCounter**: Animates numbers on scroll with comma formatting
**ScrollReveal**: Fades in and slides up elements when they enter viewport  
**HoverCardProduct**: Interactive product card with image zoom and feature reveal

## Deployment

Deploy to Vercel in one click using the Vercel CLI or dashboard.

## License

All rights reserved - Re-Leaf
