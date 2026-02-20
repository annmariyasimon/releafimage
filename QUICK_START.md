# Re-Leaf Website - Quick Start Guide

Follow these steps to get the website running after downloading the ZIP file.

## Step 1: Extract and Navigate

Extract the ZIP file and open your terminal in the project folder:
```bash
cd re-leaf-website
```

## Step 2: Install Dependencies

```bash
pnpm install
```

Or if you use npm:
```bash
npm install
```

## Step 3: Add Missing Images

The ZIP file may not include the image files. Choose ONE method:

### Method A: Automatic Download (Recommended)
```bash
# Windows (PowerShell)
node download-images.js

# macOS/Linux
chmod +x download-images.sh
./download-images.sh
```

### Method B: Generate Placeholder Images
```bash
python3 generate-images.py
```

### Method C: Manual - Use Your Own Images
1. Create `public/images/` folder
2. Add your images with these names:
   - hero-banner.jpg
   - bio-tank.jpg
   - event-setup.jpg
   - construction-site.jpg
   - recycling-process.jpg
   - about-background.jpg
   - releaf-logo.png

## Step 4: Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Step 5: Build for Production

```bash
pnpm build
pnpm start
```

## Step 6: Deploy to Vercel

```bash
pnpm deploy
```

Or use the Vercel dashboard to connect your Git repository.

---

## Project Structure

```
re-leaf-website/
├── app/
│   ├── page.tsx           # Main homepage
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Styles & animations
├── components/
│   ├── header.tsx         # Navigation
│   ├── footer.tsx         # Footer
│   ├── animated-counter.tsx
│   ├── scroll-reveal.tsx
│   └── hover-card-product.tsx
├── public/
│   └── images/            # Add your images here
├── package.json
└── tsconfig.json
```

---

## Features

✓ Single-page responsive design
✓ Smooth scroll animations
✓ Animated counters
✓ Product showcase with hover effects
✓ Contact form
✓ Mobile-friendly navigation
✓ Green color theme (customizable)

---

## Customization

### Change Colors
Edit `/app/globals.css` lines 92-125 to change the green theme.

### Change Content
Edit `/app/page.tsx` to update text, headings, and section content.

### Add Your Logo
Replace `public/images/releaf-logo.png` with your logo.

### Update Contact Info
Find and replace contact details in the Contact section (bottom of page.tsx).

---

## Troubleshooting

### Images not showing?
1. Run `node download-images.js` to download missing images
2. Check `public/images/` folder has all 7 files
3. Clear browser cache and reload
4. Check browser console (F12) for errors

### Styles not loading?
1. Run `pnpm install` again
2. Delete `.next` folder and restart server
3. Check `/app/globals.css` is not corrupted

### Port 3000 already in use?
```bash
pnpm dev -- -p 3001
```

---

## Deployment Checklist

Before deploying:
- [ ] All images are in `public/images/`
- [ ] Contact email/phone updated
- [ ] Company links updated
- [ ] Built successfully: `pnpm build`
- [ ] Tested locally: `pnpm dev`

---

## Support Files

- `REGENERATE_IMAGES.md` - Detailed image setup guide
- `SETUP_GUIDE.md` - Complete setup documentation
- `DOWNLOAD_NOTES.md` - Download troubleshooting
- `README.md` - Project overview

---

## Next Steps

1. Add your images to `public/images/`
2. Run `pnpm dev`
3. Customize colors and content
4. Deploy to Vercel

Happy building! 🌱
