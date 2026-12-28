import { ArrowUpRight } from 'lucide-react';
import { PALETTE, PROFILE } from '../data/profile';

export function ContactFooter() {
  return (
    <footer id="contato" className="bg-[#3D3D3D] text-[#EEEEEE] py-16 border-t-4 border-[#26619C]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-[#C3E7C4] text-[#3D3D3D] text-xs font-bold">
              Vamos conversar?
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Aberto a trocar ideias sobre tecnologia, software e novos desafios.
            </h2>
            <p className="text-sm sm:text-base text-[#EEEEEE]/75 max-w-xl leading-relaxed">
              Quer conversar sobre desenvolvimento Full-Stack em Node.js/TypeScript, Agents &amp;
              MCPs, SDLC AI-Driven ou Product Discovery? Me encontre nas redes abaixo.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#EEEEEE]/5 border border-[#715E5B]/50 p-6 space-y-3">
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-[#26619C] hover:bg-[#1E4F80] text-[#EEEEEE] font-semibold text-sm transition-colors"
              >
                <span>LinkedIn · {PROFILE.brandName}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-[#EEEEEE]/10 hover:bg-[#EEEEEE]/18 text-[#EEEEEE] font-semibold text-sm transition-colors border border-[#EEEEEE]/10"
              >
                <span>GitHub · @{PROFILE.githubUsername}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={PROFILE.links.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-[#EEEEEE]/10 hover:bg-[#EEEEEE]/18 text-[#EEEEEE] font-semibold text-sm transition-colors border border-[#EEEEEE]/10"
              >
                <span>X / Twitter · @{PROFILE.githubUsername}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <div className="pt-2 flex items-center gap-2 text-xs text-[#C3E7C4]">
                <span className="inline-block w-2 h-2 rounded-full bg-[#C3E7C4] shrink-0" />
                <span>Off-code: movido a música no Spotify e bons desafios de engenharia.</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#715E5B]/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#EEEEEE]/65">
          <p>© {new Date().getFullYear()} {PROFILE.fullName}</p>
          <div className="flex items-center gap-2 font-mono">
            {PALETTE.map((color) => (
              <span
                key={color.hex}
                title={`${color.role}: ${color.hex}`}
                className="inline-flex items-center gap-1"
              >
                <span
                  className="w-2.5 h-2.5 rounded-xs border border-white/30"
                  style={{ backgroundColor: color.hex }}
                />
                <span className="hidden sm:inline">{color.hex}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
