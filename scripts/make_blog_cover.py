#!/usr/bin/env python3
"""Make a branded 1200x630 cover image for a Nexivo blog post.

Usage:
  python3 scripts/make_blog_cover.py --slug my-post --title "Post title" --category "SEO"
Writes public/blog/<slug>.webp. Use "/blog/<slug>.webp" as the post's featuredImage.
Needs Pillow (pip install pillow). Fonts: Plus Jakarta Sans (SIL Open Font License), in scripts/fonts.
"""
import argparse
import os
import textwrap

from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
W, H = 1200, 630
BG = (18, 18, 16)
TEAL = (93, 202, 165)
OFFWHITE = (244, 242, 235)
ACCENTS = {
    'SEO': (93, 202, 165),
    'Website Development': (55, 138, 221),
    'Digital Marketing': (155, 120, 230),
    'Google & Meta Ads': (240, 160, 80),
    'Growth Strategy': (93, 202, 165),
}


def font(name, size):
    return ImageFont.truetype(os.path.join(HERE, 'fonts', name), size)


def glow(img, colour, centre, radius):
    layer = Image.new('RGB', (W, H), BG)
    d = ImageDraw.Draw(layer)
    x, y = centre
    d.ellipse([x - radius, y - radius, x + radius, y + radius], fill=colour)
    layer = layer.filter(ImageFilter.GaussianBlur(radius // 2))
    return Image.blend(img, layer, 0.35)


def wrap(draw, text, fnt, max_width):
    words, lines, line = text.split(), [], ''
    for w in words:
        test = f'{line} {w}'.strip()
        if draw.textlength(test, font=fnt) <= max_width:
            line = test
        else:
            if line:
                lines.append(line)
            line = w
    if line:
        lines.append(line)
    return lines


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--slug', required=True)
    ap.add_argument('--title', required=True)
    ap.add_argument('--category', default='Growth Strategy')
    ap.add_argument('--out', default=None)
    a = ap.parse_args()

    accent = ACCENTS.get(a.category, TEAL)
    img = Image.new('RGB', (W, H), BG)
    img = glow(img, accent, (1050, 60), 340)
    img = glow(img, (55, 138, 221), (80, 640), 280)
    d = ImageDraw.Draw(img)

    # Brand
    brand = font('PlusJakartaSans-ExtraBold.ttf', 40)
    d.text((80, 70), 'Nex', font=brand, fill=(255, 255, 255))
    d.text((80 + d.textlength('Nex', font=brand), 70), 'ivo.', font=brand, fill=TEAL)

    # Category pill
    cat_font = font('PlusJakartaSans-Medium.ttf', 24)
    label = a.category.upper()
    tw = d.textlength(label, font=cat_font)
    d.rounded_rectangle([80, 150, 80 + tw + 40, 194], radius=22, outline=accent, width=2)
    d.text((100, 172), label, font=cat_font, fill=accent, anchor='lm')

    # Title: largest size that fits in 4 lines
    for size in (68, 62, 56, 50, 44):
        tfont = font('PlusJakartaSans-ExtraBold.ttf', size)
        lines = wrap(d, a.title, tfont, W - 160)
        if len(lines) <= 4:
            break
    lines = lines[:4]
    y = 230
    for line in lines:
        d.text((80, y), line, font=tfont, fill=OFFWHITE)
        y += int(size * 1.18)

    # Footer
    foot = font('PlusJakartaSans-Medium.ttf', 24)
    d.rectangle([80, 548, 380, 550], fill=accent)
    d.text((80, 570), 'studionexivo.com  ·  Web design, SEO & digital marketing', font=foot, fill=(170, 170, 160))

    out = a.out or os.path.join(ROOT, 'public', 'blog', f'{a.slug}.webp')
    os.makedirs(os.path.dirname(out), exist_ok=True)
    img.save(out, 'WEBP', quality=85, method=6)
    print(out)


if __name__ == '__main__':
    main()
