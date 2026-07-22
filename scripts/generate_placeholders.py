"""
Generates on-brand placeholder assets so the site renders correctly
before the user swaps in their real photo, project screenshots, and
certificate images.

Run once: python3 scripts/generate_placeholders.py
"""
from PIL import Image, ImageDraw, ImageFont
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

VOID = (5, 7, 12)
SURFACE = (13, 18, 32)
ACCENT = (57, 255, 160)
ION = (79, 182, 255)
INK = (232, 238, 245)
MUTED = (120, 132, 155)


def get_font(size):
    candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]
    for c in candidates:
        if os.path.exists(c):
            return ImageFont.truetype(c, size)
    return ImageFont.load_default()


def gradient_bg(size, c1, c2):
    w, h = size
    base = Image.new("RGB", size, c1)
    top = Image.new("RGB", size, c2)
    mask = Image.new("L", size)
    mask_data = []
    for y in range(h):
        mask_data.extend([int(255 * (y / h))] * w)
    mask.putdata(mask_data)
    base.paste(top, (0, 0), mask)
    return base


def make_project_cover(path, label):
    img = gradient_bg((1200, 800), SURFACE, VOID)
    draw = ImageDraw.Draw(img)
    # subtle grid
    for x in range(0, 1200, 60):
        draw.line([(x, 0), (x, 800)], fill=(255, 255, 255, 10), width=1)
    # glow circle
    draw.ellipse((700, 100, 1150, 550), fill=None, outline=ACCENT, width=2)
    draw.ellipse((550, 400, 950, 800), fill=None, outline=ION, width=2)
    font = get_font(46)
    draw.text((60, 700), label, font=font, fill=INK)
    draw.text((60, 60), "PROJECT PREVIEW", font=get_font(22), fill=MUTED)
    img.save(path, quality=88)


def make_cert(path, label):
    img = gradient_bg((1000, 700), SURFACE, VOID)
    draw = ImageDraw.Draw(img)
    draw.rectangle((40, 40, 960, 660), outline=ACCENT, width=3)
    draw.rectangle((60, 60, 940, 640), outline=ION, width=1)
    font = get_font(34)
    draw.text((100, 300), "CERTIFICATE", font=get_font(26), fill=MUTED)
    draw.text((100, 340), label, font=font, fill=INK)
    img.save(path, quality=88)


def make_profile_placeholder(path):
    # Simple silhouette placeholder (transparent PNG) — replace with a real cutout photo
    w, h = 900, 1300
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    # simple humanoid silhouette
    draw.ellipse((w/2-110, 80, w/2+110, 300), fill=(20, 26, 42, 255))
    draw.rounded_rectangle((w/2-190, 280, w/2+190, 950), radius=140, fill=(20, 26, 42, 255))
    draw.rounded_rectangle((w/2-260, 900, w/2-60, 1280), radius=60, fill=(20, 26, 42, 255))
    draw.rounded_rectangle((w/2+60, 900, w/2+260, 1280), radius=60, fill=(20, 26, 42, 255))
    img.save(path)


def make_og_cover(path):
    img = gradient_bg((1200, 630), SURFACE, VOID)
    draw = ImageDraw.Draw(img)
    draw.ellipse((-100, -100, 400, 400), outline=ACCENT, width=2)
    draw.ellipse((800, 300, 1400, 900), outline=ION, width=2)
    draw.text((80, 260), "Alex Rayner", font=get_font(64), fill=INK)
    draw.text((80, 340), "Full-Stack Developer & UI/UX Engineer", font=get_font(28), fill=MUTED)
    img.save(path, quality=90)


if __name__ == "__main__":
    projects_dir = os.path.join(ROOT, "public", "projects")
    certs_dir = os.path.join(ROOT, "public", "certificates")
    images_dir = os.path.join(ROOT, "public", "images")
    os.makedirs(projects_dir, exist_ok=True)
    os.makedirs(certs_dir, exist_ok=True)
    os.makedirs(images_dir, exist_ok=True)

    make_project_cover(os.path.join(projects_dir, "aurora-cover.jpg"), "Aurora Analytics")
    make_project_cover(os.path.join(projects_dir, "lumen-cover.jpg"), "Lumen Commerce")
    make_project_cover(os.path.join(projects_dir, "pulse-cover.jpg"), "Pulse Design System")

    make_cert(os.path.join(certs_dir, "aws-saa.jpg"), "AWS Solutions Architect")
    make_cert(os.path.join(certs_dir, "gcp-dev.jpg"), "Google Cloud Developer")
    make_cert(os.path.join(certs_dir, "meta-frontend.jpg"), "Meta Front-End Cert")
    make_cert(os.path.join(certs_dir, "google-ux.jpg"), "Google UX Design Cert")

    make_profile_placeholder(os.path.join(images_dir, "profile.png"))
    make_og_cover(os.path.join(images_dir, "og-cover.jpg"))

    print("Placeholder assets generated.")
