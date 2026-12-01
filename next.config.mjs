import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  turbopack: {
    root: import.meta.dirname,
  },
  // Pages moved when the help was grouped by product; old links keep working.
  async redirects() {
    return [
      { source: "/docs/desktop/screenshots", destination: "/docs/screenshots/desktop", permanent: true },
      { source: "/docs/desktop", destination: "/docs/screenshots/desktop", permanent: true },
      { source: "/docs/editing/markers", destination: "/docs/recording/markers", permanent: true },
    ];
  },
};

export default withMDX(config);
