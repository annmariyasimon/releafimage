#!/bin/bash

# Re-Leaf Website - Image Verification Script
# Checks if all required images are present in the public/images folder

echo "Checking Re-Leaf website image files..."
echo "========================================"

IMAGES=(
    "public/images/hero-banner.jpg"
    "public/images/bio-tank.jpg"
    "public/images/event-setup.jpg"
    "public/images/construction-site.jpg"
    "public/images/recycling-process.jpg"
    "public/images/about-background.jpg"
    "public/images/releaf-logo.png"
)

MISSING=0

for image in "${IMAGES[@]}"; do
    if [ -f "$image" ]; then
        echo "✓ Found: $image"
    else
        echo "✗ Missing: $image"
        MISSING=$((MISSING + 1))
    fi
done

echo "========================================"

if [ $MISSING -eq 0 ]; then
    echo "All images found! You're ready to go."
    echo "Run 'pnpm dev' to start the development server."
else
    echo "Missing $MISSING image(s)."
    echo "Please refer to SETUP_GUIDE.md for instructions on adding images."
fi
