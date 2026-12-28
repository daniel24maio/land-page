import { useState } from 'react';
import { ExternalLink, Languages } from 'lucide-react';
import { CERTIFICATION_TRACKS, PROFILE, type CertificationTrack } from '../data/profile';

type CertFilter = 'all' | CertificationTrack['id'];

const FILTERS: Array<{ id: CertFilter; label: string }> = [
  { id: 'all', label: 'Todas' },
  { id: 'ai', label: 'AI, Agents & MCPs' },
  { id: 'product', label: 'Produto & Discovery' },
  { id: 'arch', label: 'Arquitetura & DevOps' },
  { id: 'data', label: 'Dados & Cloud' },
];

export function CertificationsSection() {
  const [filter, setFilter] = useState<CertFilter>('all');

  const visibleTracks = CERTIFICATION_TRACKS.filter(
    (track) => filter === 'all' || track.id === filter
  );

  return (
    <section id="certificacoes" className="py-14 sm:py-16 border-t border-[#715E5B]/20 bg-white/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#26619C]">
              Aprendizado Contínuo
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#3D3D3D] mt-1.5 tracking-tight">
              Certificações &amp; Treinamentos Recentes
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar certificações">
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visibleTracks.map((track) => (
            <article
              key={track.id}
              className={`card-surface rounded-2xl p-6 ${
                track.highlighted
                  ? 'bg-gradient-to-br from-white to-[#C3E7C4]/20 !border-[#C3E7C4]'
                  : ''
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                    track.highlighted
                      ? 'bg-[#C3E7C4] text-[#3D3D3D]'
                      : track.id === 'product'
                        ? 'bg-[#26619C]/12 text-[#26619C]'
                        : track.id === 'arch'
                          ? 'bg-[#EEEEEE] text-[#3D3D3D]'
                          : 'bg-[#715E5B]/15 text-[#715E5B]'
                  }`}
                >
                  {track.badge}
                </span>
                <span className="font-mono text-xs text-[#715E5B]">{track.period}</span>
              </div>

              <h3 className="text-lg font-bold text-[#3D3D3D] mb-3">{track.title}</h3>

              <ul className="space-y-2 text-sm text-[#715E5B]">
                {track.items.map((item) => (
                  <li key={`${item.title}-${item.date}`} className="flex items-start justify-between gap-2">
                    <span>
                      <strong className="text-[#3D3D3D]">{item.title}</strong> · {item.issuer}
                    </span>
                    <span className="font-mono text-xs shrink-0">{item.date}</span>
                  </li>
                ))}
              </ul>

              {track.note && (
                <p className="mt-4 pt-3 border-t border-[#715E5B]/15 text-xs text-[#715E5B] leading-relaxed">
                  {track.note}
                </p>
              )}

              {track.showLinkedinLink && (
                <div className="mt-4 pt-3 border-t border-[#715E5B]/15">
                  <a
                    href={PROFILE.links.linkedinCertifications}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#26619C] hover:underline"
                  >
                    <span>Ver todas as credenciais no LinkedIn</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Bloco dedicado de Idiomas */}
        <div className="mt-6 rounded-2xl bg-white border border-[#26619C]/30 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#26619C]/12 text-[#26619C] flex items-center justify-center shrink-0">
              <Languages className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h3 className="text-base font-bold text-[#3D3D3D]">
                  Idiomas · Inglês Nível {PROFILE.languages.englishLevel}
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-[#C3E7C4] text-[#3D3D3D] text-xs font-bold">
                  {PROFILE.languages.englishLabel}
                </span>
              </div>
              <p className="text-sm text-[#715E5B] leading-relaxed">
                Nível <strong className="text-[#3D3D3D]">B2 em Inglês</strong> de acordo com o
                último teste de nivelamento realizado na plataforma da{' '}
                <strong className="text-[#3D3D3D]">CNA</strong>. Português nativo.
              </p>
            </div>
          </div>
          <span className="px-3 py-1.5 rounded-lg bg-[#EEEEEE] text-[#3D3D3D] font-mono text-xs font-semibold shrink-0 self-start sm:self-center">
            Avaliação CNA · B2
          </span>
        </div>
      </div>
    </section>
  );
}
