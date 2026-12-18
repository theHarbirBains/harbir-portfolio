"""The picture of the resume the opening page's Resume sheet shows (src/components/ResumeSheet.astro).

A phone can't show a PDF inside a page, so the sheet shows the PDF's first page as a picture, and
its Download PDF button hands over the PDF itself. Run this whenever public/Harbir-Bains-Resume.pdf
changes, so the two always match:

    pip install pypdfium2 pillow
    python tools/resume-page.py

It renders the page at 200 dpi (1700 px across a Letter page, sharp at twice the sheet's width)
into src/assets/resume-page.png; Astro makes the WebPs the page serves from it.
"""

from pathlib import Path

import pypdfium2 as pdfium

ROOT = Path(__file__).resolve().parent.parent
PDF = ROOT / 'public' / 'Harbir-Bains-Resume.pdf'
OUT = ROOT / 'src' / 'assets' / 'resume-page.png'
DPI = 200

pdf = pdfium.PdfDocument(str(PDF))
if len(pdf) != 1:
    print(f'Note: the PDF has {len(pdf)} pages; the sheet shows the first.')
page = pdf[0].render(scale=DPI / 72).to_pil().convert('RGB')
page.save(OUT, optimize=True)
print(f'{OUT.relative_to(ROOT)}: {page.width} x {page.height}')
