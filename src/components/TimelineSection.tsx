import { useState } from 'react';
import { TIMELINE_ITEMS } from '../data/profile';

type TimelineFilter = 'all' | 'work' | 'edu';

const FILTERS: Array<{ id: TimelineFilter; label: string }> = [
  { id: 'all', label: 'Tudo' },
  { id: 'work', label: 'Profissional' },
  { id: 'edu', label: 'Acadêmica' },
];

export function TimelineSection() {
  const [filter, setFilter] = useState<TimelineFilter>('all');

  const visibleItems = TIMELINE_ITEMS.filter(
    (item) => filter === 'all' || item.category === filter
  );

  return (
    <section id="trajetoria" className="py-14 sm:py-16 border-t border-[#715E5B]/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#26619C]">
              Experiência &amp; Formação
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#3D3D3D] mt-1.5 tracking-tight">
              Trajetória
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar trajetória">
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

        <div className="relative pl-6 sm:pl-8 border-l-2 border-[#715E5B]/30 space-y-6">
          {visibleItems.map((item) => (
            <article key={item.id} className="relative card-surface rounded-2xl p-5 sm:p-6">
              <span
                className={`absolute -left-[31px] sm:-left-[39px] top-6 rounded-full ${
                  item.isCurrent
                    ? 'w-4 h-4 bg-[#26619C] ring-4 ring-[#C3E7C4]'
                    : item.category === 'work'
                      ? 'w-3.5 h-3.5 bg-[#26619C] ring-4 ring-[#EEEEEE]'
                      : 'w-3.5 h-3.5 bg-[#715E5B] ring-4 ring-[#EEEEEE]'
                }`}
              />

              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                {item.isCurrent ? (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#C3E7C4] text-[#3D3D3D] text-xs font-bold">
                    {item.period}
                  </span>
                ) : item.badge ? (
                  <span className="px-2 py-0.5 rounded bg-[#EEEEEE] text-[#3D3D3D] text-xs font-semibold">
                    {item.badge}
                  </span>
                ) : (
                  <span className="text-xs font-bold text-[#715E5B] font-mono">{item.period}</span>
                )}
                <span className="text-xs font-mono text-[#715E5B]">
                  {item.category === 'work' ? '· Profissional' : '· Acadêmica'}
                </span>
              </div>

              <h3 className="text-lg font-bold text-[#3D3D3D]">{item.role}</h3>
              <p className="text-sm font-semibold text-[#26619C] mb-2">{item.organization}</p>
              <p className="text-sm text-[#715E5B] leading-relaxed">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
