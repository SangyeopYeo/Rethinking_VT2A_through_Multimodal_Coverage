/**
 * Client-side PDF.js renderer.
 *
 * Why: browser PDF viewers (Chrome PDFium / Edge / Firefox) are inconsistent
 * about scrollbar gutters and fit modes — even with `#view=Fit` they often
 * still reserve room for a scrollbar or produce one when the page doesn't
 * round-trip perfectly. Rendering the PDF ourselves into a <canvas> lets us
 * scale the page to fit the container precisely. No scrollbar can possibly
 * appear because there's nothing to scroll.
 *
 * Usage: any `<canvas data-pdf-src="..."></canvas>` on the page will be
 * automatically rendered to fit its parent element. Re-renders on resize.
 */

import * as pdfjsLib from 'pdfjs-dist';

// Worker is fetched from a CDN. PDF.js refuses to run without one configured.
pdfjsLib.GlobalWorkerOptions.workerSrc =
  'https://cdn.jsdelivr.net/npm/pdfjs-dist@5.7.284/build/pdf.worker.min.mjs';

interface CanvasEl extends HTMLCanvasElement {
  __pdfRendered?: boolean;
  __pdfPromise?: Promise<void>;
}

async function renderOne(canvas: CanvasEl) {
  const url = canvas.dataset.pdfSrc;
  if (!url) return;
  const container = canvas.parentElement as HTMLElement | null;
  if (!container) return;

  try {
    const pdf = await pdfjsLib.getDocument(url).promise;
    const page = await pdf.getPage(1);

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const base = page.getViewport({ scale: 1 });

    // Fit page into container's content box (already padded by CSS)
    const cw = container.clientWidth;
    const ch = container.clientHeight;
    if (cw === 0 || ch === 0) return;
    const fitScale = Math.min(cw / base.width, ch / base.height);
    if (!isFinite(fitScale) || fitScale <= 0) return;

    const viewport = page.getViewport({ scale: fitScale * dpr });
    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);
    canvas.style.width = `${viewport.width / dpr}px`;
    canvas.style.height = `${viewport.height / dpr}px`;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    // Clear any previous render
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    await page.render({
      canvas,
      canvasContext: ctx,
      viewport,
    } as any).promise;
    canvas.__pdfRendered = true;
    canvas.dataset.pdfReady = 'true';
  } catch (err) {
    console.warn('[pdf-canvas] render failed for', url, err);
    canvas.dataset.pdfError = 'true';
  }
}

function renderAll() {
  const canvases = document.querySelectorAll<CanvasEl>('canvas[data-pdf-src]');
  canvases.forEach(canvas => {
    canvas.__pdfPromise = renderOne(canvas);
  });
}

// Re-render on viewport resize so the canvas always matches the container.
let rafId = 0;
function scheduleRerender() {
  if (rafId) return;
  rafId = requestAnimationFrame(() => {
    renderAll();
    rafId = 0;
  });
}

if (typeof window !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderAll, { once: true });
  } else {
    renderAll();
  }
  window.addEventListener('resize', scheduleRerender, { passive: true });
}
