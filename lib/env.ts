import "server-only";

export const env = {
    WP_BACKEND_URL: (process.env.WP_BACKEND_URL ?? "https://backend.shjarabclub.ae").replace(/\/$/, ""),
    WP_GRAPHQL_AUTH: process.env.WP_GRAPHQL_AUTH ?? "",
    SITE_URL: process.env.NEXT_PUBLIC_SITE_URL ?? "https://shjarabclub.ae",
};
