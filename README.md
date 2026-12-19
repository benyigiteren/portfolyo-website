# yigiteren.org

Yiğit Eren'in kişisel bağlantı sayfası (linktree tarzı, tek sayfa).

## Teknoloji

- **Vite + React 19 + TypeScript**
- **Tailwind CSS v4**
- **Aceternity UI** bileşenleri: `CloudShader` (akan koyu kırmızı bulut arka planı), `LiquidGlass` (kırılmalı cam kartlar), `GlowingEffect` (imleci takip eden kenar parlaması)
- **atmos-fx** — yağmur efekti (kartlara çarpıp sıçrar)
- **Motion** — hover/tap animasyonları
- `react-icons`, `lucide-react`

## Geliştirme

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/ üretir
npm run preview  # dist/ önizleme
```

## Yayın

Cloudflare Workers üzerinde statik asset olarak yayınlanır (`wrangler.jsonc` → `dist/`).

- Otomatik: `main` dalına push → Cloudflare Workers Builds (`npm run build` + `npx wrangler deploy`)
- Manuel: `npm run build && npx wrangler deploy`

## İçerik düzenleme

- Bağlantılar ve açıklama metni: `src/App.tsx` (`LINKS` dizisi ve `DESCRIPTION` sabiti)
- Renkler / akışkan ölçüler: `src/index.css`
- Logo, favicon, OG görseli ve fontlar: `public/`

## Eski sürüm

Next.js tabanlı önceki site silinmedi; `eski-site` dalında duruyor:

```bash
git checkout eski-site
```
