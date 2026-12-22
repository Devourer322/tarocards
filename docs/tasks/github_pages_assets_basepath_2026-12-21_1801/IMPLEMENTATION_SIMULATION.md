# IMPLEMENTATION_SIMULATION

## withBasePath

```ts
const base = normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH);
export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  if (!base) return path;
  if (path === base || path.startsWith(`${base}/`)) return path;
  return `${base}${path}`;
}
```

## assets.ts

```ts
const p = (path: string) => withBasePath(path);
export const ASSETS = {
  brand: { logo: p("/assets/brand/logo.png"), … },
  …
};
```

## Ожидание в HTML после build:pages

`<img src="/tarocards/assets/tarot/major/17-star.webp" …>` (или эквивалент в JSON props).

## Проверка вручную

Открыть в браузере (после деплоя):

`https://devourer322.github.io/tarocards/assets/brand/logo.png` → 200