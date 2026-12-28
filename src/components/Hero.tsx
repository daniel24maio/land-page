import { useState } from 'react';
import { ArrowRight, Github, Linkedin, Zap } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function Hero() {
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <section id="inicio" className="relative overflow-hidden py-14 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-35 blur-3xl bg-[#C3E7C4]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full opacity-15 blur-3xl bg-[#26619C]"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C3E7C4] text-[#3D3D3D] text-xs font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-[#26619C]" />
              <span>{PROFILE.eyebrow}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#3D3D3D] tracking-tight leading-[1.12]">
              Daniel Gonçalves
              <br />
              <span className="text-[#26619C]">da Silva</span>
            </h1>

            <p className="text-base sm:text-lg text-[#715E5B] leading-relaxed max-w-2xl">
              Desenvolvedor{' '}
              <strong className="text-[#3D3D3D] font-semibold">
                Full-Stack focado em Node.js e TypeScript
              </strong>{' '}
              na <strong className="text-[#3D3D3D] font-semibold">CI&amp;T</strong>, unindo{' '}
              <strong className="text-[#3D3D3D] font-semibold">Engenharia de Software</strong>,{' '}
              <strong className="text-[#3D3D3D] font-semibold">AI-Driven SDLC</strong> (Agents,
              Orquestração, Skills e MCPs) e{' '}
              <strong className="text-[#3D3D3D] font-semibold">Visão de Produto</strong> para
              transformar problemas reais em software escalável.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projetos"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#26619C] text-[#EEEEEE] text-sm font-semibold hover:bg-[#1E4F80] transition-colors shadow-sm"
              >
                <span>Explorar Projetos</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-white border border-[#715E5B]/35 text-[#3D3D3D] text-sm font-semibold hover:border-[#26619C] hover:text-[#26619C] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-white border border-[#715E5B]/35 text-[#3D3D3D] text-sm font-semibold hover:border-[#26619C] hover:text-[#26619C] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white border border-[#715E5B]/25 shadow-lg overflow-hidden">
              <div className="bg-[#26619C] px-6 py-5 text-[#EEEEEE] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  {!avatarFailed ? (
                    <img
                      src={PROFILE.avatarUrl}
                      alt={`Foto de perfil de ${PROFILE.fullName}`}
                      onError={() => setAvatarFailed(true)}
                      className="w-14 h-14 rounded-xl object-cover border-2 border-[#C3E7C4] bg-[#C3E7C4]"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-xl bg-[#C3E7C4] text-[#3D3D3D] flex items-center justify-center font-extrabold text-xl tracking-tight border-2 border-[#EEEEEE]/40">
                      {PROFILE.initials}
                    </div>
                  )}
                  <div>
                    <p className="font-bold text-base leading-tight">{PROFILE.shortName}</p>
                    <p className="text-xs text-[#EEEEEE]/85 mt-0.5">{PROFILE.location}</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-[#3D3D3D]/35 text-[#C3E7C4] font-mono text-xs font-medium shrink-0">
                  {PROFILE.badgeTag}
                </span>
              </div>

              <div className="p-6 space-y-5">
                <div className="p-3.5 rounded-xl bg-[#C3E7C4]/35 border border-[#C3E7C4] flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#26619C] text-[#EEEEEE] flex items-center justify-center shrink-0 mt-0.5">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div className="text-xs leading-relaxed text-[#3D3D3D]">
                    <span className="font-bold block text-[#26619C] mb-0.5">
                      Momento Atual · SDLC AI Engineer
                    </span>
                    Full-Stack em Node.js &amp; TypeScript, orquestração de Agents, Skills, MCPs e
                    descoberta de produto orientada a valor.
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-3 rounded-xl bg-[#EEEEEE] border border-[#715E5B]/15">
                    <span className="block text-xl font-extrabold text-[#26619C]">4+</span>
                    <span className="block text-xs text-[#715E5B] mt-0.5">Anos em TI</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#EEEEEE] border border-[#715E5B]/15">
                    <span className="block text-xl font-extrabold text-[#26619C]">30+</span>
                    <span className="block text-xs text-[#715E5B] mt-0.5">Certificações</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#EEEEEE] border border-[#715E5B]/15">
                    <span className="block text-xl font-extrabold text-[#26619C]">7</span>
                    <span className="block text-xs text-[#715E5B] mt-0.5">Certs Anthropic</span>
                  </div>
                </div>

                <div className="pt-1 border-t border-[#715E5B]/15">
                  <p className="text-xs uppercase tracking-wider font-semibold text-[#715E5B] mb-2">
                    Stack de Momento
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="px-2.5 py-1 rounded-md bg-[#C3E7C4] text-[#3D3D3D] text-xs font-bold">
                      Node.js
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-[#C3E7C4] text-[#3D3D3D] text-xs font-bold">
                      TypeScript
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-[#26619C]/12 text-[#26619C] text-xs font-semibold">
                      Agents &amp; Orquestração
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-[#26619C]/12 text-[#26619C] text-xs font-semibold">
                      Skills &amp; MCPs
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-[#EEEEEE] text-[#3D3D3D] text-xs font-medium">
                      Product Discovery
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-[#EEEEEE] text-[#3D3D3D] text-xs font-medium">
                      Docker
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#715E5B]/15 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="uppercase tracking-wider font-semibold text-[#715E5B]">
                    Idiomas
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2.5 py-1 rounded-md bg-[#26619C] text-[#EEEEEE] font-semibold">
                      Inglês · B2 (CNA)
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-[#EEEEEE] text-[#3D3D3D] font-medium">
                      {PROFILE.languages.portugueseLabel}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
