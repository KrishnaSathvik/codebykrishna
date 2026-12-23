import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/skills/:id/SKILL.md", headers: [{ key: "Content-Type", value: "text/markdown; charset=utf-8" }] },
      { source: "/skills/:file.zip", headers: [{ key: "Content-Type", value: "application/zip" }] },
      { source: "/guides/:slug/starters/:file.zip", headers: [{ key: "Content-Type", value: "application/zip" }] },
      { source: "/skills/LICENSE", headers: [{ key: "Content-Type", value: "text/plain; charset=utf-8" }] },
    ];
  },
};

export default nextConfig;
