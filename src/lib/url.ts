// Prefix internal paths with the deploy base (e.g. /renzogracieniagara on GitHub Pages, / on a custom domain).
export const u = (p: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + p;
