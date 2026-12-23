# Portfolio 3.1 · Observer

Use Node 22 and npm ci. Run npm run dev for local development and npm run build for production. Test with node --experimental-strip-types --test tests/*.test.mjs.

## Vercel

Import the repository root as Vite. Use main for production, npm run build and dist. The api directory contains Node functions for contact and orbit. Keep vercel.json for case study routes and headers.

Set RESEND_API_KEY and RESEND_FROM as server-side environment variables in Vercel before deploying. Use a sender verified in Resend. For local testing use an ignored .env.local file. Never use a VITE_ prefix for credentials.

Public photos and videos live in public/photos and ship with each build. Treat these files as public. Replace files or update the gallery manifest and redeploy to change them.
