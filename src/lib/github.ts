import { site } from '../data/site';
import snapshot from '../data/repos.json';

export type Repo = {
  name: string;
  url: string;
  language: string | null;
  pushed: string;
  description: string | null;
};

let cache: Promise<Repo[]> | undefined;

/** Public, non-fork repos fetched once per build. Fails quietly to []. */
export function getRepos(): Promise<Repo[]> {
  return (cache ??= load());
}

/** Live fetch when possible; otherwise the committed snapshot in src/data/repos.json. */
async function load(): Promise<Repo[]> {
  const live = await fetchLive();
  return live.length ? live : (snapshot as Repo[]);
}

async function fetchLive(): Promise<Repo[]> {
  const user = import.meta.env.GITHUB_USER || (site.fetchGithub ? site.github : '');
  if (!user) return [];
  try {
    const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
    if (import.meta.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${import.meta.env.GITHUB_TOKEN}`;
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(user)}/repos?per_page=100&sort=pushed&type=owner`,
      { headers },
    );
    if (!res.ok) return [];
    const data: any[] = await res.json();
    return data
      .filter((r) => !r.fork)
      .map((r) => ({
        name: r.name,
        url: r.html_url,
        language: r.language,
        pushed: r.pushed_at,
        description: r.description,
      }));
  } catch {
    return [];
  }
}

const LANG: Record<string, string> = {
  TypeScript: 'teal', JavaScript: 'yellow', Python: 'sky', GDScript: 'salmon', 'C#': 'purple',
  C: 'silver', 'C++': 'pink', Rust: 'orange', Go: 'teal', HTML: 'red', CSS: 'blue', Shell: 'lime', Astro: 'orange',
};
export const langColor = (l: string | null) => LANG[l ?? ''] ?? 'olive';
