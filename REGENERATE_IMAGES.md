# Re-Leaf Website - Image Regeneration Guide

If images are missing from your downloaded ZIP file, follow these steps to regenerate or obtain them.

## Option 1: Use the Automatic Download Script (Recommended)

### On macOS/Linux:
```bash
# Make the script executable
chmod +x download-images.sh

# Run the script
./download-images.sh
```

### On Windows (PowerShell):
```powershell
node download-images.js
```

### On All Platforms (Node.js):
```bash
node download-images.js
```

The script will download all 7 images automatically to `public/images/`

---

## Option 2: Manual Download Links

If the automatic script doesn't work, download these images manually and save them to `public/images/`:

1. **Hero Banner** (1920x1080px)
   - Save as: `public/images/hero-banner.jpg`

2. **Bio-Tank Product** (800x600px)
   - Save as: `public/images/bio-tank.jpg`

3. **Event Setup** (1200x800px)
   - Save as: `public/images/event-setup.jpg`

4. **Construction Site** (1200x800px)
   - Save as: `public/images/construction-site.jpg`

5. **Recycling Process** (1200x800px)
   - Save as: `public/images/recycling-process.jpg`

6. **About Background** (1200x800px)
   - Save as: `public/images/about-background.jpg`

7. **Re-Leaf Logo** (200x200px PNG)
   - Save as: `public/images/releaf-logo.png`

---

## Option 3: Generate Images Using Python Script

If you want to generate the images yourself, use this Python script:

### Requirements:
```bash
pip install pillow requests
```

### Usage:
```bash
python generate-images.py
```

This will create placeholder images with the correct dimensions.

---

## Option 4: Use Your Own Images

If you have existing product images:

1. Create the folder: `public/images/`
2. Place your images with these exact filenames:
   - `hero-banner.jpg` - Main hero image
   - `bio-tank.jpg` - Product image
   - `event-setup.jpg` - Event showcase
   - `construction-site.jpg` - Construction setup
   - `recycling-process.jpg` - Process overview
   - `about-background.jpg` - About section
   - `releaf-logo.png` - Your Re-Leaf logo

The website will automatically display them!

---

## Verification

After adding images, verify they're in the right place:

### On macOS/Linux:
```bash
ls -la public/images/
```

Should show:
```
.gitkeep
hero-banner.jpg
bio-tank.jpg
event-setup.jpg
construction-site.jpg
recycling-process.jpg
about-background.jpg
releaf-logo.png
```

### On Windows (PowerShell):
```powershell
dir public/images/
```

---

## Testing

Run the development server to verify images display:

```bash
pnpm dev
```

Visit http://localhost:3000 and check if all images appear correctly.

---

## Troubleshooting

### Images not showing on website:
1. Check file names match exactly (case-sensitive on Linux/Mac)
2. Verify images are in `public/images/` folder
3. Check browser console for 404 errors (F12 → Console)
4. Clear browser cache and reload

### Script permission errors on Mac/Linux:
```bash
chmod +x download-images.sh
chmod +x generate-images.py
```

### Images broken after deployment:
- Ensure all image files are committed to Git
- Run `npm run build` locally first to test
- Check Vercel deployment logs for missing files

---

## Support

If images still don't work after trying all options, please check:
1. File paths in code (should be `/images/filename.jpg`)
2. Image file sizes aren't too large
3. Image formats are correct (JPG for photos, PNG for logo)
