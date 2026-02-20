#!/usr/bin/env node

/**
 * Re-Leaf Website - Image Download Script (Node.js)
 * This script downloads all required images for the Re-Leaf website
 * Works on Windows, Mac, and Linux
 */

const fs = require('fs');
const https = require('https');
const path = require('path');

const imageDir = path.join(__dirname, 'public', 'images');

// Create directory if it doesn't exist
if (!fs.existsSync(imageDir)) {
  fs.mkdirSync(imageDir, { recursive: true });
  console.log('Created public/images directory');
}

// Image URLs - These are hosted on v0's blob storage
const images = [
  {
    name: 'hero-banner.jpg',
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/hero-banner-XYZ.jpg'
  },
  {
    name: 'bio-tank.jpg',
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bio-tank-XYZ.jpg'
  },
  {
    name: 'event-setup.jpg',
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/event-setup-XYZ.jpg'
  },
  {
    name: 'construction-site.jpg',
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/construction-site-XYZ.jpg'
  },
  {
    name: 'recycling-process.jpg',
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/recycling-process-XYZ.jpg'
  },
  {
    name: 'about-background.jpg',
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/about-background-XYZ.jpg'
  },
  {
    name: 'releaf-logo.png',
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Re-leaf%20logo-vHVPXK9NyQ5y6Wh6vYgdAnPazfoFO0.png'
  }
];

async function downloadImage(imageUrl, imageName) {
  return new Promise((resolve, reject) => {
    const filePath = path.join(imageDir, imageName);
    const file = fs.createWriteStream(filePath);

    https.get(imageUrl, (response) => {
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log(`✓ Downloaded ${imageName}`);
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(filePath, () => {}); // Delete the file if error
      console.log(`✗ Failed to download ${imageName}`);
      resolve(); // Continue with next image
    });
  });
}

async function downloadAllImages() {
  console.log('Downloading Re-Leaf website images...\n');
  
  for (const image of images) {
    await downloadImage(image.url, image.name);
  }
  
  console.log('\nImage download complete!');
  console.log('If images are still missing, regenerate them using the guide in REGENERATE_IMAGES.md\n');
}

downloadAllImages().catch(console.error);
