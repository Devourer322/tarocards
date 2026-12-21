import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectDir = path.dirname(fileURLToPath(import.meta.url));

const isGithubPages = process.env.GITHUB_PAGES === "true";

function normalizeBasePath(raw: string | undefined): string {
  const trimmed = (raw ?? "").trim().replace(/\/$/, "");
  if (!trimmed) return "";
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

/** Project Pages: https://<user>.github.io/<repo>/ → `NEXT_PUBLIC_BASE_PATH=/<repo>`. */
const basePath = normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH);

const githubPagesExport: Partial<NextConfig> = isGithubPages
  ? {
      output: "export",
      basePath: basePath || undefined,
      assetPrefix: basePath || undefined,
      trailingSlash: true,
      images: { unoptimized: true },
    }
  : {};

const nextConfig: NextConfig = {
  /** Один lockfile в `webapp/` — не подниматься к `d:\arcana\package-lock.json`. */
  outputFileTracingRoot: projectDir,
  turbopack: {
    root: projectDir,
  },
  /** Доступ с LAN в dev (см. предупреждение Cross origin / allowedDevOrigins). */
  allowedDevOrigins: ["localhost", "127.0.0.1", "192.168.1.31"],
  ...githubPagesExport,
};

export default nextConfig;