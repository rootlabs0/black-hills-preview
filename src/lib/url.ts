/**
 * A path on this site, with the folder the site is served from in front: "/logo.webp"
 * stays as it is at a domain's root and becomes "/<repo>/logo.webp" on GitHub Pages.
 */
export const at = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
