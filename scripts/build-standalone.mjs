import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { build } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const outDir = path.resolve(rootDir, 'dist-ipad');
const tmpDir = path.resolve(outDir, '.tmp');
const outFile = path.resolve(outDir, 'engenhocas-ipad.html');

function collectFiles(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

function escapeInlineScript(js) {
  return js.replace(/<\/script/gi, '<\\/script');
}

function escapeInlineStyle(css) {
  return css.replace(/<\/style/gi, '<\\/style');
}

async function run() {
  fs.mkdirSync(outDir, { recursive: true });
  fs.rmSync(tmpDir, { recursive: true, force: true });

  await build({
    root: rootDir,
    configFile: false,
    mode: 'production',
    plugins: [react(), tailwindcss()],
    define: {
      'process.env.NODE_ENV': JSON.stringify('production'),
    },
    resolve: {
      alias: [
        {
          find: 'virtual:pwa-register/react',
          replacement: path.resolve(rootDir, 'src/pwa/standaloneStub.ts'),
        },
      ],
    },
    build: {
      outDir: tmpDir,
      emptyOutDir: true,
      target: 'safari15',
      cssTarget: 'safari15',
      cssCodeSplit: false,
      assetsInlineLimit: 100_000_000,
      minify: 'esbuild',
      rollupOptions: {
        input: path.resolve(rootDir, 'src/main.tsx'),
        output: {
          format: 'iife',
          name: 'EngenhocasApp',
          inlineDynamicImports: true,
          entryFileNames: 'bundle.js',
          assetFileNames: 'bundle[extname]',
        },
      },
    },
  });

  const files = collectFiles(tmpDir);
  const jsFiles = files.filter((f) => f.endsWith('.js'));
  const cssFiles = files.filter((f) => f.endsWith('.css'));

  if (jsFiles.length === 0) {
    throw new Error('Nenhum ficheiro JS foi gerado em dist-ipad/.tmp');
  }

  const jsCode = jsFiles.map((f) => fs.readFileSync(f, 'utf8')).join('\n');
  const cssCode = cssFiles.map((f) => fs.readFileSync(f, 'utf8')).join('\n');

  const iconSvgPath = path.resolve(rootDir, 'public/icons/icon.svg');
  const appleIconPath = path.resolve(rootDir, 'public/icons/apple-touch-icon.png');
  const iconSvgUri = fs.existsSync(iconSvgPath)
    ? `data:image/svg+xml;base64,${fs.readFileSync(iconSvgPath).toString('base64')}`
    : '';
  const appleIconUri = fs.existsSync(appleIconPath)
    ? `data:image/png;base64,${fs.readFileSync(appleIconPath).toString('base64')}`
    : '';

  const safeAreaCss =
    '#root{box-sizing:border-box;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);}';

  const html = `<!doctype html>
<html lang="pt-PT">
  <head>
    <meta charset="UTF-8" />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover"
    />
    <meta name="theme-color" content="#FBF8F1" />
    <meta name="mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="default" />
    <meta name="apple-mobile-web-app-title" content="Engenhocas" />
    ${iconSvgUri ? `<link rel="icon" type="image/svg+xml" href="${iconSvgUri}" />` : ''}
    ${appleIconUri ? `<link rel="apple-touch-icon" href="${appleIconUri}" />` : ''}
    <title>Engenhocas</title>
    <style>${escapeInlineStyle(cssCode)}\n${safeAreaCss}</style>
  </head>
  <body>
    <div id="root">
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;padding:24px;text-align:center;font-family:-apple-system,sans-serif;background:#ebe4d6;color:#262420;">
        <h1 style="margin:0 0 8px;font-size:24px;">Engenhocas — Oficina de Física</h1>
        <p style="margin:0;max-width:480px;line-height:1.5;font-size:15px;">A carregar o jogo... Se esta mensagem permanecer no iPad (por exemplo, na pré-visualização da app Ficheiros), abre este ficheiro HTML numa app que execute JavaScript localmente (como HTML Viewer, Documents ou via Atalhos para o Safari).</p>
      </div>
    </div>
    <script>${escapeInlineScript(jsCode)}</script>
  </body>
</html>
`;

  fs.writeFileSync(outFile, html, 'utf8');
  fs.rmSync(tmpDir, { recursive: true, force: true });

  const stats = fs.statSync(outFile);
  const kb = (stats.size / 1024).toFixed(1);
  console.log(`Ficheiro standalone criado: ${outFile} (${kb} KB)`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
