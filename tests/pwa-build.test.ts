import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const DIST_DIR = path.resolve(__dirname, '../dist');

describe('Configuração PWA offline e subdiretório (Fase 4)', () => {
  it('gera manifest.webmanifest válido com caminhos relativos e idioma pt-PT', () => {
    const manifestPath = path.join(DIST_DIR, 'manifest.webmanifest');
    expect(fs.existsSync(manifestPath)).toBe(true);

    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8')) as {
      lang: string;
      display: string;
      orientation: string;
      start_url: string;
      scope: string;
      id: string;
      icons: Array<{ src: string; sizes: string; type: string; purpose?: string }>;
    };

    expect(manifest.lang).toBe('pt-PT');
    expect(manifest.display).toBe('standalone');
    expect(manifest.orientation).toBe('landscape');
    expect(manifest.start_url).toBe('./');
    expect(manifest.scope).toBe('./');
    expect(manifest.id).toBe('./');

    expect(manifest.icons.length).toBeGreaterThanOrEqual(4);
    for (const icon of manifest.icons) {
      expect(icon.src.startsWith('/')).toBe(false);
      const fullIconPath = path.join(DIST_DIR, icon.src);
      expect(fs.existsSync(fullIconPath)).toBe(true);
    }
  });

  it('gera Service Worker (sw.js) e index.html com referências relativas', () => {
    const swPath = path.join(DIST_DIR, 'sw.js');
    expect(fs.existsSync(swPath)).toBe(true);
    const swContent = fs.readFileSync(swPath, 'utf-8');
    expect(swContent).toContain('precacheAndRoute');

    const htmlPath = path.join(DIST_DIR, 'index.html');
    expect(fs.existsSync(htmlPath)).toBe(true);
    const html = fs.readFileSync(htmlPath, 'utf-8');
    expect(html).toContain('lang="pt-PT"');
    expect(html).toContain('manifest.webmanifest');
    expect(html).not.toContain('href="/assets/');
    expect(html).not.toContain('src="/assets/');
  });
});
