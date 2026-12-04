# Matheus Galvain — Portfólio

Portfólio de tela única, bilíngue (PT em `/`, EN em `/en/`), feito em **Next.js 16** com exportação estática.
A pintura do vale ganha profundidade com WebGL, partículas de pólen, capim e galho em primeiro plano, pétalas ao vento e som ambiente opcional.

## Rodar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # gera a pasta out/ (site estático pronto para publicar)
npm start        # serve a pasta out/ em http://localhost:3000
```

## Publicar

**GitHub Pages (matheusgalvain.github.io):** suba este projeto no repositório `MatheusGalvain.github.io`, vá em
*Settings → Pages → Source: GitHub Actions*. O workflow `.github/workflows/deploy.yml` faz o build e publica a cada push na `main`.

**Vercel:** importe o repositório; o Vercel detecta o Next.js. Em *Settings → Build*, deixe o comando `npm run build` e a pasta de saída `out`.

Se o domínio mudar, defina `NEXT_PUBLIC_SITE_URL` (ex.: `https://matheusgalvain.com`) para atualizar canonical, sitemap, Open Graph e dados estruturados.

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Textos PT/EN, projetos, cursos, ferramentas, links | `src/lib/content.ts` |
| Estrutura da página (HTML) | `src/components/Portfolio.tsx` |
| Visual (CSS) | `src/app/globals.css` |
| Troca de cenas, projetos, janelas, formulário | `src/engine/core.js` |
| WebGL, partículas, capim, galho, pétalas | `src/engine/fx.js` |
| Som ambiente | `src/engine/audio.js` |
| SEO (título, descrição, Open Graph, hreflang) | `src/lib/meta.ts`, `src/app/sitemap.ts`, `src/app/robots.ts` |
| Imagens | `public/img` (cenas em 768/1152/1792 px, mapas de profundidade, camadas e pétalas) |

## Como ele chega em 100 no Lighthouse

- **Todo o conteúdo vem no HTML** (as cinco cenas, projetos, cursos), com CSS e fontes embutidos: o primeiro desenho da tela não depende de JavaScript.
- **Sem React no navegador em produção.** A página não precisa de hidratação, então `scripts/postbuild.mjs` remove o runtime do Next do HTML exportado e carrega só a camada interativa (`/js/entry.js` e módulos sob demanda: ~26 KB + GSAP), empacotada com esbuild.
- **Efeitos depois do primeiro desenho:** a pintura aparece como imagem (`<img>` com `fetchpriority="high"`), e o WebGL entra quando o navegador fica ocioso, carregando texturas uma a uma.
- **Sem GPU, sem WebGL pesado:** em renderização por software (máquinas sem aceleração, e também o servidor do PageSpeed) ou se a animação não acompanhar, o site mostra a pintura estática com transição suave entre as cenas. Para ver os efeitos mesmo assim, abra com `?fx=force`.
- Acessibilidade: navegação por teclado (setas, Page Up/Down, Esc), janelas com `<dialog>`, foco gerenciado, `prefers-reduced-motion` respeitado, link "pular para o conteúdo".

Resultado medido (Lighthouse 13, mobile e desktop, PT e EN): Desempenho 100 · Acessibilidade 100 · Boas práticas 100 · SEO 100.
Em execuções repetidas o desempenho mobile fica em 100 na maioria das vezes e às vezes 98–99, por oscilação normal do Lighthouse; o número também pode variar um pouco de acordo com a hospedagem.

## Imagens

`scripts/images.mjs` gera as versões otimizadas a partir das imagens originais (uso único):
`node scripts/images.mjs caminho/para/as/imagens-originais`.
