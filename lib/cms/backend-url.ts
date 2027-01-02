import "server-only";

/**
 * WordPress origin used by GraphQL, forms, and media proxying.
 * Local `.env.local` is not uploaded to Vercel, so fall back to the live
 * backend when `WP_BACKEND_URL` is missing from the deployment environment.
 */
export const WP_BACKEND_URL = (
    process.env.WP_BACKEND_URL ?? "https://backend.shjarabclub.ae"
).replace(/\/$/, "");
