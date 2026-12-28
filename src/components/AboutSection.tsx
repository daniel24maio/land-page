import { Code2, Lightbulb, Zap } from 'lucide-react';

export function AboutSection() {
  return (
    <section id="sobre" className="py-14 sm:py-16 border-t border-[#715E5B]/20 bg-white/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#26619C]">
            Sobre mim · Momento de Carreira
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#3D3D3D] mt-1.5 tracking-tight">
            Engenharia de Software, SDLC AI Engineer &amp; Visão de Produto
          </h2>
          <p className="text-sm sm:text-base text-[#715E5B] mt-3 leading-relaxed">
            Meu momento atual une desenvolvimento{' '}
            <strong className="text-[#3D3D3D]">Full-Stack em Node.js com TypeScript</strong>,
            aplicação estruturada de{' '}
            <strong className="text-[#3D3D3D]">IA no ciclo de vida de software (SDLC)</strong> e{' '}
            <strong className="text-[#3D3D3D]">mentalidade de produto</strong> — garantindo entregas
            tecnicamente sólidas que resolvem o problema certo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <article className="card-surface rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#26619C]/12 text-[#26619C] flex items-center justify-center mb-4">
                <Code2 className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-[#3D3D3D] mb-2">
                Engenharia de Software &amp; Arquitetura
              </h3>
              <p className="text-sm text-[#715E5B] leading-relaxed">
                Trajetória prática da <strong className="text-[#3D3D3D]">CLI Consultoria</strong> à{' '}
                <strong className="text-[#3D3D3D]">CI&amp;T</strong>, combinando Full-Stack em{' '}
                <strong className="text-[#3D3D3D]">Node.js &amp; TypeScript</strong> com fundamentos
                de{' '}
                <strong className="text-[#3D3D3D]">
                  SOLID, Arquitetura em Camadas/MVC, APIs REST maduras, JWT/ACL/RBAC, Docker em
                  produção e testes E2E (Playwright)
                </strong>
                .
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#715E5B]/15 text-xs font-mono text-[#26619C]">
              Node.js · TypeScript · SOLID · Docker · REST
            </div>
          </article>

          <article className="card-surface rounded-2xl p-6 flex flex-col justify-between bg-gradient-to-br from-white to-[#C3E7C4]/30 !border-[#C3E7C4]">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#C3E7C4] text-[#3D3D3D] flex items-center justify-center">
                  <Zap className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#C3E7C4] text-[#3D3D3D] text-xs font-bold">
                  Momento Atual
                </span>
              </div>
              <h3 className="font-bold text-base text-[#3D3D3D] mb-2">
                Visão de SDLC AI Engineer
              </h3>
              <p className="text-sm text-[#715E5B] leading-relaxed">
                Uso prático de{' '}
                <strong className="text-[#3D3D3D]">
                  Agents, Orquestração, Skills e MCPs (Model Context Protocol)
                </strong>{' '}
                ao longo de todo o SDLC — da especificação e codificação assistida à revisão, testes
                e arquiteturas com <strong className="text-[#3D3D3D]">RAG e Claude API</strong>,
                validado por 7 certificações da <strong className="text-[#3D3D3D]">Anthropic</strong>
                .
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#715E5B]/15 text-xs font-mono text-[#26619C]">
              Agents · Orquestração · Skills · MCPs · RAG
            </div>
          </article>

          <article className="card-surface rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#715E5B]/15 text-[#715E5B] flex items-center justify-center mb-4">
                <Lightbulb className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-[#3D3D3D] mb-2">
                Visão de Produto &amp; Discovery
              </h3>
              <p className="text-sm text-[#715E5B] leading-relaxed">
                Formação recente em{' '}
                <strong className="text-[#3D3D3D]">
                  Design Thinking, Definição e Validação de Problemas, Planejamento de Product
                  Discovery e Problem Solving (Tera &amp; PM3)
                </strong>{' '}
                — conectando decisões técnicas a hipóteses validadas e impacto real para o usuário.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#715E5B]/15 text-xs font-mono text-[#26619C]">
              Product Discovery · Design Thinking · PM3 · Tera
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
