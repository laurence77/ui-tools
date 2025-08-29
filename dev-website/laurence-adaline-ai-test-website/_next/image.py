import os
import sys
from urllib.parse import parse_qs
import shutil

# Parse query string
query = os.environ.get("QUERY_STRING", "")
params = parse_qs(query)

url = params.get("url", [""])[0] 
w = params.get("w", ["800"])[0]
q = params.get("q", ["75"])[0]

# Map URL to actual file
if url.startswith("/_next/static/media/footer-product-shot"):
    image_path = "_next/static/media/footer-product-shot.808add0c.png"
elif url.startswith("/_next/static/media/footer-hills"):
    image_path = "_next/static/media/footer-hills.ff4cc6a5.png"  
elif url.startswith("/_next/static/media/footer-dock-reflection"):
    image_path = "_next/static/media/footer-dock-reflection.e3fe19af.png"
elif url.startswith("/_next/static/media/footer-dock"):
    image_path = "_next/static/media/footer-dock.e8aaad8f.png"
elif url.startswith("/images/hero-product-shot"):
    image_path = "images/hero-product-shot.png"
else:
    image_path = "images/image_2.png"  # fallback

# Serve the image
if os.path.exists(image_path):
    print("Content-Type: image/png")
    print()
    sys.stdout.flush()
    with open(image_path, "rb") as f:
        shutil.copyfileobj(f, sys.stdout.buffer)
else:
    print("Status: 404 Not Found")
    print("Content-Type: text/plain")
    print()
    print("Image not found")
