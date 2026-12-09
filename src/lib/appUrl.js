// Canonical links and hreflang need the real domain on the live site, not the per-deploy URL.
const vercelHost =
  (process.env.VERCEL_ENV === 'production' && process.env.VERCEL_PROJECT_PRODUCTION_URL) || process.env.VERCEL_URL;

export const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || (vercelHost ? `https://${vercelHost}` : 'http://localhost:3000');
