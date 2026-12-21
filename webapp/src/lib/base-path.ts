/** Совпадает с `normalizeBasePath` в `next.config.ts` и CI (`NEXT_PUBLIC_BASE_PATH`). */

export function normalizeBasePath(raw: string | undefined): string {
  const trimmed = (raw ?? "").trim().replace(/\/$/, "");
  if (!trimmed) return "";
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

const basePath = normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH);

/** Префикс для путей из `public/` при Project GitHub Pages (`/<repo>/assets/...`). */
export function withBasePath(path: string): string {
  if (!path.startsWith("/")) {
    throw new Error(`withBasePath: ожидается абсолютный путь от корня сайта, получено: ${path}`);
  }
  if (!basePath) return path;
  return `${basePath}${path}`;
}