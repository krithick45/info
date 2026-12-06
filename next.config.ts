import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain HTML/CSS/JS site to `out/`.
// That folder can be uploaded to any web host (including your current one),
// or the repo can be deployed to Vercel as-is.
// On GitHub Pages a project site lives at https://<user>.github.io/<repo>/,
// so the GitHub Actions workflow sets PAGES_BASE_PATH (e.g. "/infomindz").
// Locally and on a custom domain it is empty.
const basePath = process.env.PAGES_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  trailingSlash: true,
  images: { unoptimized: true },
  // Cache Components / Partial Prefetching are not supported with static export.
  cacheComponents: false,
  partialPrefetching: false,
  // Tailwind CSS v4 loader (from create-next-app)
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
