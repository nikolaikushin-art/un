/** NERPA is served under /nerpa/. Prefixes root-relative URLs used outside the router. */
export const withBase = (path: string) =>
  path.startsWith("/") ? import.meta.env.BASE_URL.replace(/\/$/, "") + path : path;
