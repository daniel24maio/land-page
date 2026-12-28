import { useState } from 'react';
import { ExternalLink, RefreshCw, Star } from 'lucide-react';
import { formatShortDate, useGithubProjects } from '../hooks/useGithubProjects';

type ProjectFilter = 'all' | 'ts' | 'iot' | 'php';

const FILTERS: Array<{ id: ProjectFilter; label: string }> = [
  { id: 'all', label: 'Todos (3)' },
  { id: 'ts', label: 'TypeScript (2)' },
  { id: 'iot', label: 'IoT (1)' },
  { id: 'php', label: 'PHP (1)' },
];

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const { projects, status } = useGithubProjects();

  const visibleProjects = projects.filter(
    (project) => filter === 'all' || project.categories.includes(filter)
  );

  return (
    <section id="projetos" className="py-14 sm:py-16 border-t border-[#715E5B]/20 bg-white/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-bold uppercase tracking-widest text-[#26619C]">
                Portfólio GitHub
              </span>
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#EEEEEE] text-[#715E5B] border border-[#715E5B]/20"
                title="Curadoria fixa enriquecida dinamicamente via API pública do GitHub"
              >
                <RefreshCw
                  className={`w-3 h-3 ${status === 'loading' ? 'animate-spin text-[#26619C]' : 'text-[#26619C]'}`}
                />
                {status === 'synced'
                  ? 'Sincronizado com GitHub API'
                  : status === 'loading'
                    ? 'Sincronizando GitHub...'
                    : 'Modo offline (cache local)'}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#3D3D3D] mt-1.5 tracking-tight">
              Projetos em Destaque
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar projetos">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={`px-3.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#26619C] text-[#EEEEEE] border-[#26619C]'
                      : 'bg-white text-[#3D3D3D] border-[#715E5B]/35 hover:border-[#26619C] hover:text-[#26619C]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleProjects.map((project) => (
            <article
              key={project.repoName}
              className={`card-surface rounded-2xl p-6 flex flex-col justify-between ${
                project.featured
                  ? 'bg-gradient-to-br from-white to-[#C3E7C4]/25 !border-[#C3E7C4]'
                  : ''
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      project.featured
                        ? 'bg-[#C3E7C4] text-[#3D3D3D]'
                        : project.categories.includes('iot')
                          ? 'bg-[#26619C]/12 text-[#26619C]'
                          : 'bg-[#715E5B]/15 text-[#715E5B]'
                    }`}
                  >
                    {project.categoryLabel}
                  </span>
                  <div className="flex items-center gap-2 font-mono text-xs text-[#715E5B]">
                    {project.stars > 0 && (
                      <span className="inline-flex items-center gap-1 text-[#3D3D3D]">
                        <Star className="w-3.5 h-3.5 fill-[#26619C] text-[#26619C]" />
                        {project.stars}
                      </span>
                    )}
                    <span>{formatShortDate(project.pushedAt) || project.year}</span>
                  </div>
                </div>

                <h3 className="text-xl font-extrabold text-[#3D3D3D] mb-2">
                  {project.displayName}
                </h3>
                <p className="text-sm text-[#715E5B] leading-relaxed mb-4">{project.description}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#715E5B]/15">
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2.5 py-1 rounded-md bg-[#26619C]/10 text-[#26619C] text-xs font-semibold">
                    {project.language}
                  </span>
                  {project.tags
                    .filter((tag) => tag.toLowerCase() !== project.language.toLowerCase())
                    .map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-[#EEEEEE] text-[#3D3D3D] text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                </div>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#26619C] hover:underline"
                >
                  <span>Ver código</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
