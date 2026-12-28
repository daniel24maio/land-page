import { useEffect, useState } from 'react';
import { CURATED_PROJECTS, PROFILE, type CuratedProject } from '../data/profile';

export interface EnrichedProject extends CuratedProject {
  stars: number;
  language: string;
  pushedAt: string;
  syncedFromGithub: boolean;
}

interface GithubApiRepo {
  name: string;
  stargazers_count: number;
  language: string | null;
  pushed_at: string;
  updated_at: string;
  html_url: string;
}

interface CachedPayload {
  timestamp: number;
  repos: GithubApiRepo[];
}

const CACHE_KEY = `gh_repos_cache_${PROFILE.githubUsername}_v1`;
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hora

function buildInitialProjects(): EnrichedProject[] {
  return CURATED_PROJECTS.map((project) => ({
    ...project,
    stars: project.fallbackStars,
    language: project.fallbackLanguage,
    pushedAt: project.fallbackUpdatedAt,
    syncedFromGithub: false,
  }));
}

function mergeWithGithub(repos: GithubApiRepo[]): EnrichedProject[] {
  const byName = new Map(repos.map((r) => [r.name.toLowerCase(), r]));

  return CURATED_PROJECTS.map((project) => {
    const match = byName.get(project.repoName.toLowerCase());
    if (!match) {
      return {
        ...project,
        stars: project.fallbackStars,
        language: project.fallbackLanguage,
        pushedAt: project.fallbackUpdatedAt,
        syncedFromGithub: false,
      };
    }

    return {
      ...project,
      stars: match.stargazers_count,
      language: match.language || project.fallbackLanguage,
      pushedAt: match.pushed_at || match.updated_at || project.fallbackUpdatedAt,
      url: match.html_url || project.url,
      syncedFromGithub: true,
    };
  });
}

export function formatShortDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return '';
  return new Intl.DateTimeFormat('pt-BR', {
    month: 'short',
    year: 'numeric',
  }).format(parsed);
}

export function useGithubProjects() {
  const [projects, setProjects] = useState<EnrichedProject[]>(buildInitialProjects);
  const [status, setStatus] = useState<'loading' | 'synced' | 'fallback'>('loading');

  useEffect(() => {
    const controller = new AbortController();

    async function loadGithubData() {
      try {
        const rawCache = localStorage.getItem(CACHE_KEY);
        if (rawCache) {
          const parsed: CachedPayload = JSON.parse(rawCache);
          if (Date.now() - parsed.timestamp < CACHE_TTL_MS && Array.isArray(parsed.repos)) {
            setProjects(mergeWithGithub(parsed.repos));
            setStatus('synced');
            return;
          }
        }
      } catch {
        // Ignora falhas de acesso ao localStorage
      }

      try {
        const response = await fetch(
          `https://api.github.com/users/${PROFILE.githubUsername}/repos?per_page=100&sort=updated`,
          {
            headers: { Accept: 'application/vnd.github+json' },
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          setStatus('fallback');
          return;
        }

        const repos: GithubApiRepo[] = await response.json();
        setProjects(mergeWithGithub(repos));
        setStatus('synced');

        try {
          const payload: CachedPayload = { timestamp: Date.now(), repos };
          localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
        } catch {
          // Ignora quota de localStorage
        }
      } catch (error) {
        if ((error as Error).name !== 'AbortError') {
          setStatus('fallback');
        }
      }
    }

    loadGithubData();
    return () => controller.abort();
  }, []);

  return { projects, status };
}
