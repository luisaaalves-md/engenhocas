import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { App } from './ui/App';

// Polyfill de CanvasRenderingContext2D.prototype.roundRect para browsers WebKit/iPadOS antigos
if (
  typeof CanvasRenderingContext2D !== 'undefined' &&
  typeof CanvasRenderingContext2D.prototype.roundRect !== 'function'
) {
  CanvasRenderingContext2D.prototype.roundRect = function roundRectPolyfill(
    x: number,
    y: number,
    w: number,
    h: number,
    radii: number | DOMPointInit | Iterable<number | DOMPointInit> = 0,
  ) {
    let rVal = 0;
    if (typeof radii === 'number') {
      rVal = radii;
    } else if (Array.isArray(radii)) {
      const first = radii[0];
      rVal = typeof first === 'number' ? first : (first?.x ?? 0);
    } else if (radii && typeof radii === 'object' && 'x' in radii) {
      rVal = radii.x ?? 0;
    }
    const signW = w < 0 ? -1 : 1;
    const signH = h < 0 ? -1 : 1;
    const absW = Math.abs(w);
    const absH = Math.abs(h);
    const r = Math.max(0, Math.min(rVal, absW / 2, absH / 2));
    const x0 = w < 0 ? x + w : x;
    const y0 = h < 0 ? y + h : y;
    this.moveTo(x0 + r, y0);
    if (signW * signH >= 0) {
      this.arcTo(x0 + absW, y0, x0 + absW, y0 + absH, r);
      this.arcTo(x0 + absW, y0 + absH, x0, y0 + absH, r);
      this.arcTo(x0, y0 + absH, x0, y0, r);
      this.arcTo(x0, y0, x0 + absW, y0, r);
    }
    this.closePath();
  };
}

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
