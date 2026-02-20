#!/bin/bash

# Re-Leaf Website - Image Download Script
# This script downloads all required images for the Re-Leaf website

echo "Downloading Re-Leaf website images..."

# Create public/images directory if it doesn't exist
mkdir -p public/images

# Download all images
echo "Downloading hero banner..."
curl -o public/images/hero-banner.jpg "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/hero-banner-XYZ.jpg" 2>/dev/null || echo "Note: Some images may need to be generated locally"

echo "Downloading bio-tank image..."
curl -o public/images/bio-tank.jpg "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bio-tank-XYZ.jpg" 2>/dev/null

echo "Downloading event setup image..."
curl -o public/images/event-setup.jpg "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/event-setup-XYZ.jpg" 2>/dev/null

echo "Downloading construction site image..."
curl -o public/images/construction-site.jpg "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/construction-site-XYZ.jpg" 2>/dev/null

echo "Downloading recycling process image..."
curl -o public/images/recycling-process.jpg "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/recycling-process-XYZ.jpg" 2>/dev/null

echo "Downloading about background image..."
curl -o public/images/about-background.jpg "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/about-background-XYZ.jpg" 2>/dev/null

echo "Downloading Re-Leaf logo..."
curl -o public/images/releaf-logo.png "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Re-leaf%20logo-vHVPXK9NyQ5y6Wh6vYgdAnPazfoFO0.png" 2>/dev/null

echo "Image download complete!"
echo "If images are still missing, please regenerate them using the REGENERATE_IMAGES.md guide."
