import { projects } from '../content/projects.js';
import { profile } from '../site.config.js';

export function createProjectsService({ fetchImpl = globalThis.fetch, now = Date.now, env = process.env } = {}) {
  let cached = null;
  let until = 0;
  let inflight = null;
  return async function getProjects() {
    if (cached && now() < until) return cached;
    if (inflight) return inflight;
    inflight = (async () => {
      const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'Breena-Portfolio' };
      if (env.GITHUB_TOKEN) headers.Authorization = 'Bearer ' + env.GITHUB_TOKEN;
      const results = await Promise.allSettled(projects.map(async (project) => {
        const response = await fetchImpl(
          'https://api.github.com/repos/' + profile.githubUsername + '/' + encodeURIComponent(project.repository),
          { headers, signal: AbortSignal.timeout(5000) },
        );
        if (!response.ok) throw new Error('GitHub unavailable');
        const data = await response.json();
        if (data.private || data.owner?.login?.toLowerCase() !== profile.githubUsername ||
            data.name !== project.repository) throw new Error('Unexpected repository');
        return {
          ...project,
          language: typeof data.language === 'string' ? data.language : null,
          updatedAt: typeof data.pushed_at === 'string' ? data.pushed_at : null,
          archived: data.archived === true,
          metadataLive: true,
        };
      }));
      const hasLive = results.some((result) => result.status === 'fulfilled');
      cached = {
        projects: results.map((result, i) => result.status === 'fulfilled' ? result.value : {
          ...projects[i], language: null, updatedAt: null, metadataLive: false,
        }),
        source: hasLive ? 'github' : 'saved',
      };
      until = now() + (hasLive ? 15 * 60 * 1000 : 60 * 1000);
      return cached;
    })();
    try { return await inflight; }
    finally { inflight = null; }
  };
}
