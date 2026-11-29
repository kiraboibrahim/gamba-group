/** The site's own path for `path` (e.g. '/contact'), with the deploy base in front. */
export const url = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`;

/** The current page's path without the deploy base, for comparing with nav paths. */
export const pagePath = (pathname: string) =>
  pathname.slice(import.meta.env.BASE_URL.replace(/\/$/, '').length).replace(/\/$/, '') || '/';
