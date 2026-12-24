# EutecticX · 共晶万象 Official Website

Official bilingual website (`EN / 中文`) for **EutecticX (共晶万象)** — Verifiable Vertical Intelligence for Scientific & Industrial Discovery, anchored by our flagship Materials Science Vertical Intelligence suite.

## Local Development

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:5178`.

## Production Build

```bash
npm run build
```

Static bundle outputs to `dist/`.

## Zero-Cost Deployment on Cloudflare Pages

1. Push this directory to a GitHub repository.
2. In Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → connect the repository.
3. Configure:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Bind your custom domain (`eutecticx.com` and `www.eutecticx.com`) under **Custom domains**. `public/_redirects` automatically enables clean client-side routes for `/privacy` and `/terms`.
