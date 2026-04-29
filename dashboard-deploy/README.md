# SkyHighEV Dashboard — Render deploy

## Option A — Static Site (recommended)
* **Build command**: `npm install && npm run build`
* **Publish directory**: `dist`

## Option B — Web Service
* **Build command**: `npm install && npm run build`
* **Start command**: `npm start`

## Required environment variables (build-time, get baked into the bundle)
* `VITE_API_BASE_URL` — your API server URL, e.g. `https://skyhighev-api.onrender.com`
* `ADMIN_KEY`         — same value you set on the API server
* `WORKER_API_KEY`    — same value you set on the API server
* `TOTP_SECRET`       — same value you set on the API server

> Note: these are **build-time** vars (Vite inlines them). After changing any
> of them you must trigger a fresh build on Render.
