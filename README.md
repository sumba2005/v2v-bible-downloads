# v2v-bible downloads

A tiny static site that serves download links for verse-by-verse audio Bible
archives. The site deploys to **Render (Static Site)**; the large `.zip` files
are hosted on **Cloudflare R2** (free egress) and linked from the page.

```
index.html     page markup
styles.css     styling
config.js      ← the only file you edit (R2 URL + file list)
app.js         renders the download cards from config.js
render.yaml    Render blueprint (no build step)
```

> The `mp3/*.zip` files are **not** in this repo (they're ~4–5 GB each and
> exceed GitHub's 100 MB limit). They live on R2. See step 1.

---

## 1. Host the files on Cloudflare R2

1. In the Cloudflare dashboard: **R2 → Create bucket** (e.g. `v2v-bible`).
2. Upload the archives to the bucket:
   - `BSB_verses_ck.zip`
   - `KRV_verses_jk.zip`
   - `KJV_verses_tb.zip`

   For multi-GB uploads use rclone or the Wrangler CLI rather than the browser:
   ```bash
   # Wrangler
   wrangler r2 object put v2v-bible/BSB_verses_ck.zip --file mp3/BSB_verses_ck.zip
   wrangler r2 object put v2v-bible/KRV_verses_jk.zip --file mp3/KRV_verses_jk.zip
   ```
3. Make the bucket publicly readable — either:
   - **Settings → Public access → enable the `r2.dev` subdomain**, giving a URL
     like `https://pub-xxxxxxxx.r2.dev`, **or**
   - attach a **custom domain** (recommended for production), e.g.
     `https://files.your-domain.com`.
4. Copy that public base URL.

## 2. Point the site at R2

Edit **`config.js`** and set `R2_BASE_URL` to your public base URL (no trailing
slash). That's the only change needed — the download buttons activate
automatically once it's no longer the placeholder.

## 3. Deploy to Render

1. Push this repo to GitHub.
2. Render Dashboard → **New → Static Site** → connect the repo.
3. Render reads `render.yaml` automatically. If entering settings manually:
   - **Build Command:** *(leave blank)*
   - **Publish Directory:** `.`
4. **Deploy Static Site.** Every push to the deployed branch redeploys.

You'll get a `*.onrender.com` URL; add a custom domain in the site's Settings
if you want.

---

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Until `R2_BASE_URL` is set, the download buttons show **"Not configured yet"**.
