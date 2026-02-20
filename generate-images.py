#!/usr/bin/env python3

"""
Re-Leaf Website - Image Generation Script
Generates placeholder images for the website if originals are missing.
This is useful for development and testing.
"""

import os
from PIL import Image, ImageDraw, ImageFont
import colorsys

def create_gradient(width, height, color1, color2):
    """Create a gradient image between two colors"""
    image = Image.new('RGB', (width, height), color1)
    draw = ImageDraw.Draw(image, 'RGBA')
    
    for y in range(height):
        r = int(color1[0] + (color2[0] - color1[0]) * y / height)
        g = int(color1[1] + (color2[1] - color1[1]) * y / height)
        b = int(color1[2] + (color2[2] - color1[2]) * y / height)
        draw.line([(0, y), (width, y)], fill=(r, g, b))
    
    return image

def add_text(image, text, position='center'):
    """Add text to an image"""
    draw = ImageDraw.Draw(image)
    width, height = image.size
    
    # Create a simple text
    bbox = draw.textbbox((0, 0), text)
    text_width = bbox[2] - bbox[0]
    text_height = bbox[3] - bbox[1]
    
    if position == 'center':
        x = (width - text_width) // 2
        y = (height - text_height) // 2
    
    draw.text((x, y), text, fill='white')
    return image

def create_images():
    """Generate all required images"""
    os.makedirs('public/images', exist_ok=True)
    
    # Green color from Re-Leaf logo (approximately)
    green = (72, 194, 78)  # #48C24E
    light_green = (144, 222, 150)
    dark_green = (40, 120, 45)
    
    print("Generating Re-Leaf website images...")
    
    # 1. Hero Banner (1920x1080)
    print("Generating hero-banner.jpg...")
    hero = create_gradient(1920, 1080, dark_green, green)
    draw = ImageDraw.Draw(hero)
    draw.text((960, 500), "Re-Leaf", fill='white')
    draw.text((960, 550), "Eco-Friendly Sanitation", fill=light_green)
    hero.save('public/images/hero-banner.jpg', 'JPEG', quality=85)
    
    # 2. Bio-Tank (800x600)
    print("Generating bio-tank.jpg...")
    bio = create_gradient(800, 600, light_green, green)
    draw = ImageDraw.Draw(bio)
    draw.text((400, 280), "Bio-Tank", fill='white')
    bio.save('public/images/bio-tank.jpg', 'JPEG', quality=85)
    
    # 3. Event Setup (1200x800)
    print("Generating event-setup.jpg...")
    event = create_gradient(1200, 800, green, dark_green)
    draw = ImageDraw.Draw(event)
    draw.text((600, 380), "Event Setup", fill='white')
    event.save('public/images/event-setup.jpg', 'JPEG', quality=85)
    
    # 4. Construction Site (1200x800)
    print("Generating construction-site.jpg...")
    construction = create_gradient(1200, 800, dark_green, light_green)
    draw = ImageDraw.Draw(construction)
    draw.text((600, 380), "Construction Site", fill='white')
    construction.save('public/images/construction-site.jpg', 'JPEG', quality=85)
    
    # 5. Recycling Process (1200x800)
    print("Generating recycling-process.jpg...")
    recycling = create_gradient(1200, 800, (76, 175, 80), (129, 199, 132))
    draw = ImageDraw.Draw(recycling)
    draw.text((600, 380), "Recycling Process", fill='white')
    recycling.save('public/images/recycling-process.jpg', 'JPEG', quality=85)
    
    # 6. About Background (1200x800)
    print("Generating about-background.jpg...")
    about = create_gradient(1200, 800, light_green, green)
    draw = ImageDraw.Draw(about)
    draw.text((600, 380), "Sustainable Future", fill='white')
    about.save('public/images/about-background.jpg', 'JPEG', quality=85)
    
    # 7. Re-Leaf Logo (200x200 PNG)
    print("Generating releaf-logo.png...")
    logo = Image.new('RGB', (200, 200), 'white')
    draw = ImageDraw.Draw(logo)
    # Draw a simple green square/leaf shape
    draw.rectangle([50, 50, 150, 150], fill=green, outline=dark_green, width=3)
    draw.text((60, 85), "Re-Leaf", fill=dark_green)
    logo.save('public/images/releaf-logo.png', 'PNG')
    
    print("\n✓ All images generated successfully!")
    print("Images are now available in public/images/")
    print("\nNote: These are placeholder images. For best results, replace them with")
    print("actual product photography and your professional Re-Leaf logo.")

if __name__ == '__main__':
    try:
        create_images()
    except ImportError:
        print("Error: PIL/Pillow not installed.")
        print("Install it with: pip install pillow")
    except Exception as e:
        print(f"Error generating images: {e}")
