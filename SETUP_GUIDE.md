# Re-Leaf Website - Setup Guide

## Important: Image Files

If the `public/images` folder is missing from your ZIP download, follow these steps:

### Option 1: Download Images Directly

1. Create the `public/images` folder manually in your project root if it doesn't exist:
   ```bash
   mkdir -p public/images
   ```

2. Download the images from the original Re-Leaf website or use the placeholder images:
   - hero-banner.jpg - Hero section background (1920x1080px recommended)
   - bio-tank.jpg - Bio-tank product image (800x600px recommended)
   - event-setup.jpg - Event setup image (800x600px recommended)
   - construction-site.jpg - Construction site image (800x600px recommended)
   - recycling-process.jpg - Recycling process image (800x600px recommended)
   - about-background.jpg - About section background (1200x600px recommended)

3. Place all images in the `public/images` folder

### Option 2: Use Placeholder Images

If you don't have custom images yet, you can:
1. Generate placeholder images using Midjourney, DALL-E, or similar tools
2. Save them as:
   - `public/images/hero-banner.jpg`
   - `public/images/bio-tank.jpg`
   - `public/images/event-setup.jpg`
   - `public/images/construction-site.jpg`
   - `public/images/recycling-process.jpg`
   - `public/images/about-background.jpg`

### Option 3: Repository Clone

Clone this repository to get all files including images:
```bash
git clone <repository-url>
cd releaf-website
pnpm install
pnpm dev
```

## Installation Steps

1. **Extract the ZIP file** to your desired location

2. **Install dependencies**:
   ```bash
   pnpm install
   ```

3. **Add images** (see options above):
   - Create `public/images` folder if missing
   - Add all 6 image files

4. **Run development server**:
   ```bash
   pnpm dev
   ```

5. **Open in browser**:
   - Navigate to `http://localhost:3000`

## File Structure After Setup

```
project-root/
├── app/
│   ├── page.tsx           # Main homepage
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/
│   ├── header.tsx         # Navigation
│   ├── footer.tsx         # Footer
│   ├── animated-counter.tsx
│   ├── scroll-reveal.tsx
│   └── hover-card-product.tsx
├── public/
│   ├── images/
│   │   ├── hero-banner.jpg
│   │   ├── bio-tank.jpg
│   │   ├── event-setup.jpg
│   │   ├── construction-site.jpg
│   │   ├── recycling-process.jpg
│   │   ├── about-background.jpg
│   │   └── releaf-logo.png
│   └── [other default public files]
├── package.json
├── tsconfig.json
├── next.config.mjs
└── README.md
```

## Customization

### Update Images
Replace the JPG files in `public/images/` with your own:
- All images should be optimized for web (compressed)
- Recommended format: JPEG for photos, PNG for graphics

### Change Logo
Replace `public/images/releaf-logo.png` with your own logo

### Update Content
Edit text in `/app/page.tsx` directly in the sections you want to modify

### Change Colors
The vibrant green theme is defined in `/app/globals.css` (lines 92-125). Modify the CSS variables to change colors.

## Deployment

### Deploy to Vercel (Recommended)
1. Push your code to GitHub
2. Connect your GitHub repository to Vercel
3. Vercel will auto-deploy with all files

### Deploy to Other Platforms
Make sure the `public` folder with all images is included in your deployment package.

## Troubleshooting

**Images not showing?**
- Verify files exist in `public/images/`
- Check browser console for 404 errors
- Ensure file names match exactly (case-sensitive)

**Build errors?**
- Run `pnpm install` again
- Delete `.next` folder and try `pnpm dev` again
- Check that all component imports are correct

**ZIP missing images?**
- This is a known limitation with some v0 downloads
- Follow "Option 1" or "Option 3" above to get images included

## Support

For issues or questions, check the README.md or contact Re-Leaf support.
