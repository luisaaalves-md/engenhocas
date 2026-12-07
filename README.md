# Engenhocas

Jogo 2D de puzzles de física e máquinas de Rube Goldberg, concebido em Português de Portugal para tablets Android em modo horizontal (Samsung Galaxy Tab S10 FE, com toque e S Pen).

## Comandos principais

- **Desenvolvimento local:** `npm run dev`
- **Desenvolvimento na rede local (para testar no tablet pelo Wi-Fi):** `npm run dev -- --host`
- **Testes automatizados (motor determinístico, peças, 8 níveis e PWA):** `npm test`
- **Relatório detalhado dos 8 níveis:** `npm run verify-levels`
- **Compilação de produção (TypeScript + Vite + Service Worker PWA):** `npm run build`
- **Pré-visualização da pasta `dist/`:** `npm run preview -- --port 4173`

---

## Como instalar no Samsung Galaxy Tab S10 FE (100% offline)

> Nota técnica: O Android Chrome só instala a PWA com funcionamento offline (Service Worker) em endereços **HTTPS** ou em **`localhost`**. Abrir apenas pelo IP local (`http://192.168.x.x`) serve para testes rápidos, mas não instala o modo offline.

### Opção A — GitHub Pages (Recomendada)

O projeto já inclui `base: './'`, caminhos relativos no manifesto PWA e o workflow automático [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml):

1. Cria um repositório no GitHub e faz push da branch `main` (ou corre `npm run build` e publica a pasta `dist/`).
2. No repositório GitHub, vai a **Settings → Pages → Source** e escolhe **GitHub Actions**.
3. Abre o endereço HTTPS publicado (ex.: `https://<teu-utilizador>.github.io/<repositorio>/`) no **Google Chrome** do Galaxy Tab S10 FE.
4. Aguarda um par de segundos pelo aviso **"Pronto para jogar sem internet!"**, toca no menu `⋮` do Chrome → **Adicionar ao ecrã principal** → **Instalar**.
5. O ícone **Engenhocas** fica instalado no tablet em ecrã horizontal completo e funciona mesmo sem ligação Wi-Fi.

### Opção B — Sem internet pública (Cabo USB + `adb reverse`)

1. Liga o tablet ao computador por cabo USB (com Depuração USB ativa nas Opções de Programador).
2. No computador, compila e serve a versão de produção:
   ```bash
   npm run build && npm run preview -- --port 4173
   ```
3. Noutro terminal, encaminha a porta para o tablet:
   ```bash
   adb reverse tcp:4173 tcp:4173
   ```
4. No Chrome do Galaxy Tab S10 FE, abre `http://localhost:4173` e escolhe **Adicionar ao ecrã principal → Instalar**.

### Opção C — Futuro APK Android nativo com Capacitor

A configuração base já está preparada em `capacitor.config.json` (`webDir: "dist"`, `base: "./"`):

```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap add android
npm run build && npx cap sync android
npx cap open android
```
