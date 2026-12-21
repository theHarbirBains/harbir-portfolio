"""What's on the screens of his desk (src/components/Setup.astro), each laid into its own in the photo.

The photo (src/assets/harbir-setup.jpg) is taken at an angle, so a flat picture has to be turned to
sit in a screen. Doing that in the browser (a CSS matrix3d) left the whole desk blank on a real
iPhone, so it's done here instead: each picture is projected onto its screen's four corners and saved
as an ordinary image with clear corners, which the page lays on the photo by its place alone.

Run it whenever a monitor's picture, a TV slide (tools/desk/tv-*.jpg, 16:9) or a corner changes:

    pip install pillow numpy
    python tools/desk.py

It writes src/assets/desk/*.webp, at twice the photo's own pixels, and prints where each goes
(left, top, width, height in the photo's pixels): those are Setup.astro's and SetupTv.astro's.
"""

from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / 'src' / 'assets'
OUT = ASSETS / 'desk'
SCALE = 2  # out, against the photo's pixels
SUPER = 2  # drawn this much larger, then eased down, so edges are smooth
W, H = 1920, 1080  # a screen's own size, before it's laid in

# Each screen's corners in the photo (top left, top right, bottom right, bottom left), and, where
# something stands in front of one, the outline of what shows.
MONITORS = {
    'progresso': dict(
        photo='progresso-poster.jpg', focus=0.03,
        at=[(702, 419), (945.3, 411.5), (936.6, 545), (699.5, 565)],
        behind=[(702, 419), (945.3, 411.5), (936.6, 545), (723.5, 563.5), (720, 558), (715.5, 550), (708.7, 541.3), (700, 534.5)],
    ),
    'degree': dict(
        photo='harbir-degree.jpg', focus=0.075,
        at=[(1000.5, 406), (1247, 416.5), (1243.2, 562.7), (1001.7, 539)],
        behind=[(1000.5, 406), (1247, 416.5), (1246, 493.4), (1231, 493), (1220.4, 561), (1001.7, 539)],
    ),
    'guitar': dict(
        photo='harbir-guitar.jpg', focus=0.03,
        at=[(1276.2, 421), (1427, 451.2), (1417, 646.2), (1272, 575)],
        behind=None,
    ),
}
TV = [(912.5, 94), (1453.3, 60.8), (1438.5, 387), (911.7, 369.3)]


def glass(flat: Image.Image, edge: float) -> Image.Image:
    """A sheen from the top corner, and darker towards the edges."""
    y, x = np.mgrid[0:H, 0:W]
    a = np.array(flat.convert('RGB'), dtype=float)
    sheen = np.clip(1 - (x / W * 0.88 + y / H * 0.47) / 0.46, 0, 1)[..., None] * 0.1
    a = a * (1 - sheen) + 255 * sheen
    inner = Image.new('L', (W, H), 0)
    ImageDraw.Draw(inner).rectangle([70, 70, W - 70, H - 70], fill=255)
    dark = (1 - np.array(inner.filter(ImageFilter.GaussianBlur(70)), dtype=float) / 255)[..., None] * edge
    a = a * (1 - dark) + np.array([5, 5, 14]) * dark
    return Image.fromarray(a.clip(0, 255).astype('uint8'))


def lay(flat: Image.Image, at, behind, name: str):
    """Projects `flat` onto the four corners and saves the box round them."""
    points = behind or at
    left, top = (int(min(p[k] for p in at)) - 1 for k in (0, 1))
    right, foot = (int(max(p[k] for p in at)) + 2 for k in (0, 1))
    k = SCALE * SUPER
    size = ((right - left) * k, (foot - top) * k)
    corners = [((x - left) * k, (y - top) * k) for x, y in at]
    rows, want = [], []
    for (x, y), (u, v) in zip(corners, [(0, 0), (W, 0), (W, H), (0, H)]):
        rows += [[x, y, 1, 0, 0, 0, -u * x, -u * y], [0, 0, 0, x, y, 1, -v * x, -v * y]]
        want += [u, v]
    laid = flat.transform(size, Image.PERSPECTIVE, np.linalg.solve(np.array(rows), np.array(want)), Image.BICUBIC)
    shape = Image.new('L', size, 0)
    ImageDraw.Draw(shape).polygon([((x - left) * k, (y - top) * k) for x, y in points], fill=255)
    # (Under its clear edge the picture runs on, so no dark line shows as it's eased down.)
    laid.putalpha(shape)
    laid = laid.resize((size[0] // SUPER, size[1] // SUPER), Image.LANCZOS)
    laid.save(OUT / f'{name}.webp', quality=88, method=6)
    print(f'{name}: [{left}, {top}, {right - left}, {foot - top}]')


OUT.mkdir(exist_ok=True)
for name, m in MONITORS.items():
    photo = Image.open(ASSETS / m['photo']).convert('RGB')
    photo = photo.resize((W, round(W * photo.height / photo.width)), Image.LANCZOS)
    y = round(m['focus'] * photo.height)
    lay(glass(ImageEnhance.Brightness(photo.crop((0, y, W, y + H))).enhance(0.94), 0.5), m['at'], m['behind'], name)
for slide in sorted((ROOT / 'tools' / 'desk').glob('tv-*.jpg')):
    flat = Image.open(slide).convert('RGB').resize((W, H), Image.LANCZOS)
    lay(glass(flat, 0.35), TV, None, slide.stem)
