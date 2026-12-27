/** Resolve a public asset path while respecting Vite's configured base path. */
/// <reference types="vite/client" />
export function assetUrl(
  path: string,
  base = import.meta.env.BASE_URL,
): string {
  const normalizedPath = path.replace(/^\/+/, '')
  return `${base}${normalizedPath}`
}
