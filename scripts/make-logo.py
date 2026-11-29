from collections import deque
from PIL import Image

SRC = ".cloud-attachments/83411f3cf0e01d79e783055c7d38305aac3235d4c8e451af16242eb9727d4d1d.webp"
OUT = "assets/kairo-logo.png"
FAV = "assets/favicon.png"

img = Image.open(SRC).convert("RGBA")
w, h = img.size
px = img.load()

# Flood fill the white background from the borders so the light chrome faces
# inside the mark stay opaque.
TOL = 8
seen = bytearray(w * h)
q = deque()
for x in range(w):
    q.append((x, 0))
    q.append((x, h - 1))
for y in range(h):
    q.append((0, y))
    q.append((w - 1, y))

def is_bg(p):
    r, g, b, a = p
    return a < 8 or (r >= 255 - TOL and g >= 255 - TOL and b >= 255 - TOL)

while q:
    x, y = q.popleft()
    if x < 0 or y < 0 or x >= w or y >= h:
        continue
    i = y * w + x
    if seen[i]:
        continue
    seen[i] = 1
    if not is_bg(px[x, y]):
        continue
    px[x, y] = (255, 255, 255, 0)
    q.append((x + 1, y))
    q.append((x - 1, y))
    q.append((x, y + 1))
    q.append((x, y - 1))

# Trim transparent margins, keep a little breathing room.
bbox = img.getbbox()
img = img.crop(bbox)
pad = max(8, int(max(img.size) * 0.03))
canvas = Image.new("RGBA", (img.width + pad * 2, img.height + pad * 2), (255, 255, 255, 0))
canvas.paste(img, (pad, pad), img)
canvas.thumbnail((1024, 1024), Image.LANCZOS)
canvas.save(OUT, optimize=True)

# Preview on the dark page background, to check the cut-out.
check = Image.new("RGBA", (canvas.width + 120, canvas.height + 120), (10, 11, 15, 255))
check.paste(canvas, (60, 60), canvas)
check.save("assets/_logo-check.png")

fav = canvas.copy()
fav.thumbnail((256, 256), Image.LANCZOS)
fav.save(FAV, optimize=True)

print("saved", OUT, canvas.size, "favicon", fav.size)
