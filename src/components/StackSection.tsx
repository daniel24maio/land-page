import { CAREER_STACK, CURRENT_STACK } from '../data/profile';

export function StackSection() {
  return (
    <section id="stack" className="py-14 sm:py-16 border-t border-[#715E5B]/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#26619C]">
            Ferramentas &amp; Competências
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#3D3D3D] mt-1.5 tracking-tight">
            Stack de Momento &amp; Bagagem Profissional
          </h2>
          <p className="text-sm sm:text-base text-[#715E5B] mt-2 leading-relaxed">
            Hoje atuo como{' '}
            <strong className="text-[#3D3D3D]">Full-Stack voltado a Node.js + TypeScript</strong>{' '}
            com ecossistema de <strong className="text-[#3D3D3D]">AI Engineering</strong>, apoiado
            pela base multidisciplinar construída ao longo da minha trajetória em back-end, dados e
            cloud.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="rounded-2xl bg-gradient-to-br from-white to-[#C3E7C4]/25 border-2 border-[#C3E7C4] p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#26619C] flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#26619C]" />
                Foco Atual · Full-Stack &amp; AI Engineering
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-[#C3E7C4] text-[#3D3D3D] text-xs font-bold">
                Em uso hoje
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {CURRENT_STACK.coreAndAi.map((item) => {
                const styles =
                  item.variant === 'primary'
                    ? 'bg-[#26619C] text-[#EEEEEE] font-bold'
                    : item.variant === 'accent'
                      ? 'bg-[#C3E7C4] text-[#3D3D3D] font-bold'
                      : item.variant === 'outlined'
                        ? 'bg-white border border-[#26619C]/30 text-[#3D3D3D] font-semibold'
                        : 'bg-white border border-[#715E5B]/25 text-[#3D3D3D] font-semibold';

                return (
                  <span key={item.label} className={`px-3 py-1.5 rounded-lg text-xs ${styles}`}>
                    {item.label}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#715E5B]/25 p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#26619C] flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#26619C]" />
                Arquitetura, Segurança &amp; Produto
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-[#EEEEEE] text-[#715E5B] text-xs font-semibold">
                Fundamentos
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {CURRENT_STACK.architectureAndProduct.map((item) => (
                <span
                  key={item.label}
                  className={`px-3 py-1.5 rounded-lg text-xs ${
                    item.highlight
                      ? 'bg-[#C3E7C4]/65 text-[#3D3D3D] font-bold'
                      : 'bg-[#EEEEEE] text-[#3D3D3D] font-semibold'
                  }`}
                >
                  {item.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white/80 border border-[#715E5B]/20 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#715E5B] flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#715E5B]" />
              Vivência ao longo da trajetória profissional
            </h3>
            <span className="text-xs text-[#715E5B]">
              Tecnologias utilizadas em projetos, consultoria e especializações anteriores
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
            <div>
              <p className="text-xs font-bold text-[#3D3D3D] uppercase tracking-wide mb-2.5">
                Back-end, Web &amp; Mobile
              </p>
              <div className="flex flex-wrap gap-2">
                {CAREER_STACK.backendAndWeb.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-[#EEEEEE] text-[#3D3D3D] text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-[#3D3D3D] uppercase tracking-wide mb-2.5">
                Dados, Pipelines &amp; AWS
              </p>
              <div className="flex flex-wrap gap-2">
                {CAREER_STACK.dataAndCloud.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-[#EEEEEE] text-[#3D3D3D] text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
