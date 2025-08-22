# Valeria — Link in Bio (cookieless clicks)

Sitio estático + funciones serverless en **Vercel** con contador de clics **sin cookies** usando **@vercel/kv**.

## Estructura
- `index.html` → UI (React + Tailwind vía CDN, render del componente en el navegador)
- `api/click.js` → incrementa `clicks:{key}`
- `api/stats.js` → retorna los conteos en JSON
- `package.json` → configuración mínima (ESM)

## Deploy (5 pasos)
1. `npm i` (solo para instalar @vercel/kv y @vercel/node)
2. En Vercel Dashboard → **Storage → KV → Create Database**
3. En **Project Settings → Environment Variables** agrega:
   - `KV_REST_API_URL`
   - `KV_REST_API_TOKEN`
4. Sube este proyecto (Git o arrastrar carpeta) y deploy.
5. Verifica: `/api/stats` y `?admin=valeria`

## Cambiar clave de admin
En `index.html`, busca `ADMIN_TOKEN` y cámbialo.

## Notas
- No usamos cookies ni almacenamiento de usuario para conteos.
- Fetch con `credentials: "omit"` asegura que no se manden cookies.
- `keepalive: true` ayuda a registrar clics al navegar fuera de la página.
