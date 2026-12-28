# Land Page — Daniel Gonçalves da Silva

Landing page pessoal e portfólio profissional construídos em **React + Vite + TypeScript + Tailwind CSS**, apresentando trajetória em Engenharia de Software, visão de **SDLC AI Engineer**, **Visão de Produto**, certificações e projetos em destaque no GitHub.

## Paleta de Cores

| Cor | Hex | Papel |
| --- | --- | --- |
| Azul Lapis | `#26619C` | Cor primária, CTAs, links e destaques |
| Cinza Claro | `#EEEEEE` | Fundo principal e superfícies |
| Neutro Quente | `#715E5B` | Textos de apoio, metadados e bordas sutis |
| Verde Menta | `#C3E7C4` | Badges de status, destaques de momento e acentos |
| Grafite | `#3D3D3D` | Tipografia principal e rodapé de alto contraste |

## Recursos Implementados

- **Hero & Cartão Editorial:** posicionamento Full-Stack (Node.js & TypeScript) + SDLC AI Engineer, avatar do GitHub com fallback, métricas e badge imediato de **Inglês B2 (CNA)**.
- **Sobre Mim:** focado em Engenharia de Software & Arquitetura, SDLC AI Engineer (Agents, Orquestração, Skills, MCPs) e Visão de Produto (Tera & PM3).
- **Trajetória:** timeline interativa filtrável (Profissional e Acadêmica).
- **Projetos em Destaque (Modo Híbrido):** curadoria de `chat-if-me`, `Alerta de Temperatura` e `VaiMeninas` enriquecida automaticamente via API pública do GitHub (`localStorage` cache de 1h + fallback offline).
- **Stack em Dois Níveis:** Stack de Momento (Node.js, TypeScript, Agents, MCPs, Skills, Docker, Product Discovery) + Vivência anterior na trajetória (PHP/Laravel, Java/Kotlin/Spring, Angular, Python, Airflow, AWS, Pentaho, Tableau).
- **Certificações & Idiomas:** trilhas filtráveis (Anthropic, Tera, PM3, Full Cycle, O'Reilly, Alura) e bloco dedicado de **Inglês B2 (CNA)**.

## Como Executar

```bash
npm install
npm run dev
```

### Build de Produção

```bash
npm run build
npm run preview
```

### Deploy (GitHub Actions + Portainer + Cloudflare)

- **CI/CD:** `.github/workflows/docker-publish.yml` valida o build e publica a imagem em `ghcr.io/daniel24maio/land-page:latest` a cada push na `main` (com suporte opcional ao secret `PORTAINER_WEBHOOK_URL` para redeploy automático).
- **Portainer:** use o conteúdo de `docker-compose.portainer.yml` em **Stacks → Add stack**.
- **Domínio:** configurado com `base: '/'` e canonical para `https://danielgsilva.com.br/`.
