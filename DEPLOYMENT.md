# GrowitBuddy deployment: Vercel frontend + Render backend + Neon database

This repo is prepared for your preferred setup:

- Frontend: Vercel
- Backend API: Render
- Database: Neon PostgreSQL
- Language: TypeScript
- Backend framework: Express
- Database ORM: Drizzle

The current UI is preserved. The frontend still uses the existing React components so the website stays visually the same.

## 1. Create Neon database

1. Create a new project in Neon.
2. Copy the pooled connection string.
3. Use the connection string with `sslmode=require`.

Example:

```text
postgresql://user:password@ep-example-pooler.region.aws.neon.tech/dbname?sslmode=require
```

## 2. Deploy backend on Render

1. Push this repo to GitHub.
2. In Render, create a new **Blueprint** from this repo.
3. Render will use `render.yaml`.
4. Add these environment variables in Render:

```env
DATABASE_URL=your_neon_pooled_connection_string
DATABASE_SSL=true
ADMIN_PASSWORD=your_strong_admin_password
PUBLIC_API_URL=https://your-render-api.onrender.com
CORS_ORIGIN=https://your-vercel-site.vercel.app
FRONTEND_URL=https://your-vercel-site.vercel.app
UPLOADS_DIR=/var/data/uploads
```

Optional email variables:

```env
RESEND_API_KEY=your_resend_key
NOTIFY_EMAIL=your_email@example.com
```

Render build command:

```bash
corepack enable && pnpm install --frozen-lockfile && pnpm run render:build
```

Render start command:

```bash
pnpm start
```

Check backend:

```text
https://your-render-api.onrender.com/api/healthz
```

It should return:

```json
{"status":"ok"}
```

## 3. Deploy frontend on Vercel

1. Import the same GitHub repo into Vercel.
2. Vercel will read `vercel.json`.
3. Add this frontend environment variable:

```env
VITE_API_URL=https://your-render-api.onrender.com
BASE_PATH=/
```

Do not add `/api` to `VITE_API_URL`; the code adds `/api` automatically.

Vercel build command:

```bash
corepack enable && pnpm install --frozen-lockfile && pnpm run vercel:build
```

Vercel output directory:

```text
artifacts/growitbuddy/dist/public
```

## 4. Update Render after Vercel URL is ready

After Vercel gives you the final frontend URL, go back to Render and set:

```env
CORS_ORIGIN=https://your-vercel-site.vercel.app
FRONTEND_URL=https://your-vercel-site.vercel.app
```

Then redeploy the backend.

## 5. Admin login

Open:

```text
https://your-vercel-site.vercel.app/admin
```

Use the `ADMIN_PASSWORD` that you set in Render.

## Future Next.js rebuild path

The safest exact rebuild path is:

1. Keep the current Vercel + Render + Neon setup stable.
2. Add automated tests for all important pages and admin features.
3. Migrate public pages into Next.js routes one by one.
4. Migrate admin pages after public pages are verified.
5. Keep the same API contract so admin/data features do not break.

This avoids a risky full rewrite where the UI looks different or admin features silently stop working.
