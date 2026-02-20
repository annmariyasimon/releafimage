# Re-Leaf Website - Download & Setup Instructions

## Issue: Missing Public Folder Images

Some downloads may not include the `public/images` folder due to how v0 packages ZIP files. This guide helps you fix it.

## Solution

### Step 1: Check What You Have
After extracting the ZIP:
```bash
cd releaf-website
# Run the verification script
bash check-images.sh
```

### Step 2: If Images Are Missing

The images DO exist in the project but may not be in your ZIP. Three options:

#### Option A: Clone from Git (Recommended)
If this project is in a Git repository with all files:
```bash
git clone <your-repo-url> releaf-website
cd releaf-website
pnpm install
pnpm dev
```

#### Option B: Download Images from v0
Images are available in the v0 preview. Download them manually:
1. Open the website preview in v0
2. Right-click each image and "Save image as..."
3. Save to `public/images/` folder in your local project

Images to download:
- hero-banner.jpg
- bio-tank.jpg
- event-setup.jpg
- construction-site.jpg
- recycling-process.jpg
- about-background.jpg
- releaf-logo.png

#### Option C: Use Your Own Images
If you have custom images, place them in `public/images/` with these exact names:
- `hero-banner.jpg` - Hero section (1920x1080px)
- `bio-tank.jpg` - Product image (800x600px)
- `event-setup.jpg` - Event image (800x600px)
- `construction-site.jpg` - Construction image (800x600px)
- `recycling-process.jpg` - Recycling image (800x600px)
- `about-background.jpg` - About section (1200x600px)
- `releaf-logo.png` - Logo (200x100px recommended)

### Step 3: Install & Run

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Open http://localhost:3000
```

## Verification

All files in your project should now be present:
```
releaf-website/
├── app/
├── components/
├── public/
│   └── images/
│       ├── hero-banner.jpg
│       ├── bio-tank.jpg
│       ├── event-setup.jpg
│       ├── construction-site.jpg
│       ├── recycling-process.jpg
│       ├── about-background.jpg
│       └── releaf-logo.png
├── package.json
└── [other config files]
```

## Build & Deploy

### Local Build
```bash
pnpm build
pnpm start
```

### Deploy to Vercel
1. Push to GitHub (with public/images folder)
2. Connect GitHub to Vercel
3. Deploy automatically

**Important**: When pushing to Git, make sure `public/images/` folder is included and not in `.gitignore`

### Deploy to Other Services
Ensure the `public` folder with all images is included in your deployment package.

## Troubleshooting

**Images show as broken (404)?**
- Check filenames match exactly (case-sensitive)
- Verify files exist in `public/images/`
- Check browser DevTools Network tab for the actual path

**Missing specific image?**
- Download just that image from v0 preview
- Place in `public/images/` with correct name

**ZIP still missing public folder?**
- Use Option A (Git clone) or Option C (add your own images)
- This is a limitation of some ZIP downloads; Git is the most reliable method

## Need Help?

1. Read SETUP_GUIDE.md for detailed setup instructions
2. Check README.md for project documentation
3. Verify all image files are in `public/images/`
4. Run `bash check-images.sh` to validate

## Key Takeaway

All project code is complete and working. If `public/images` is missing from your ZIP:
1. Download the images from v0 preview, OR
2. Use your own images with the correct filenames, OR
3. Clone from Git repository if available

The website will work perfectly once images are in place!
