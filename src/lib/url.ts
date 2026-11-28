/** Prefix internal paths with the configured base so the site works under a sub-path. */
export const u = (p: string) =>
  /^(https?:|mailto:|#)/.test(p) ? p : import.meta.env.BASE_URL.replace(/\/$/, '') + p;

export const isExternal = (p?: string) => !!p && /^(https?:|mailto:)/.test(p);
