# Images / teaser assets

The hero on the project page can show **one** teaser asset right under the
title + author + link row. The asset is picked from `src/content/paper/main.json`
in this priority:

1. `teaser_video` → muted, autoplaying, looping `<video>`
2. `teaser_pdf`   → embedded `<object>` (PDF) inside a light card + "open PDF" link
3. `teaser_image` → plain `<img>`
4. all empty     → nothing rendered

This project ships with `teaser.svg` as a placeholder image. Replace it with
whichever asset you actually have.

## Option A — Image (PNG / JPG / SVG) · recommended

Drop the file into `public/images/` and update `paper.teaser_image`:

```jsonc
// src/content/paper/main.json
{
  "teaser_image": "images/teaser.png",
  "teaser_video": "",
  "teaser_pdf":   ""
}
```

Recommended: **1280×720**, < 500 KB.

## Option B — PDF (drop-in, no conversion)

If your teaser is a single-page PDF (typical LaTeX export), drop it into
`public/` (anywhere is fine) and set `teaser_pdf`:

```jsonc
{
  "teaser_image": "",
  "teaser_video": "",
  "teaser_pdf":   "teaser.pdf"           // file at public/teaser.pdf
  // or "images/teaser.pdf", "files/teaser.pdf" — your choice
}
```

The hero wraps the PDF in a light card (otherwise the white page would clash
with the dark site theme) and adds an "open PDF ↗" link below the caption for
browsers that can't embed PDFs (some mobile browsers, etc.).

**Tip:** crop the PDF to just the figure (no extra whitespace, no header) for
the best result.

## Option C — Convert the PDF to PNG once (best-looking)

For maximum quality and proper dark-mode integration, render the PDF to an
image once and use **Option A** instead. Pick whichever tool you have:

### `pdftoppm` (poppler — preinstalled on most Linux/macOS)

```bash
pdftoppm -png -r 200 -singlefile teaser.pdf public/images/teaser
# → public/images/teaser.png
```

### ImageMagick

```bash
magick -density 200 teaser.pdf -trim -quality 92 public/images/teaser.png
```

### macOS (built-in)

```bash
sips -s format png teaser.pdf --out public/images/teaser.png
```

Then point `paper.teaser_image` at `images/teaser.png` and clear
`teaser_pdf`.

## Option D — Short video clip

Drop the file into `public/videos/` and update `paper.teaser_video`:

```jsonc
{ "teaser_image": "", "teaser_video": "videos/teaser.mp4", "teaser_pdf": "" }
```

The hero video is muted/looped/autoplays — good for a 5–10 second representative
clip. Keep it under 5 MB.

## Notes

- All paths are **relative to `public/`** (no leading slash). Astro joins the
  `base` URL prefix automatically at render time.
- GitHub Pages is case-sensitive: `teaser.png` ≠ `Teaser.png`.
- Precedence rule (above) means setting both `teaser_video` and `teaser_pdf`
  shows the video. Clear the field you don't want.
