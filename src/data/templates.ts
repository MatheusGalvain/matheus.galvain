/** Website templates, newest first. Each one lives as a static page in public/templates/<slug>/. */
export type Tpl = { slug: string; n: string; name: string; niche: string; lab: string; alt: string; desc: string; img: string; w: number; h: number };

export const TEMPLATES: Tpl[] = [
  { slug: "prisma", n: "07", name: "Prisma Fibra", niche: "Provedor de internet", lab: "Template 07 · Provedor · internet de fibra", alt: "Template Prisma Fibra: fios de fibra óptica com pulsos de luz ao lado do título A casa inteira na velocidade da luz", desc: "Os fios de fibra se juntam num ponto de luz com o scroll, e esse ponto se abre em cada cômodo da casa.", img: "/img/tpl-prisma.jpg", w: 1200, h: 750 },
  { slug: "ladob", n: "06", name: "Lado B", niche: "Bar e loja de discos", lab: "Template 06 · Bar e loja · discos de vinil", alt: "Template Lado B: capa de disco laranja com um vinil saindo dela ao lado do título Lado B", desc: "O disco toca com chiado de verdade e o scroll folheia um caixote de LPs, um por vez.", img: "/img/tpl-ladob.jpg", w: 1200, h: 750 },
  { slug: "rota", n: "05", name: "Rota", niche: "Agência de viagens", lab: "Template 05 · Turismo · agência de viagens", alt: "Template Rota: foto aérea de dunas e lagoa com um cartão de embarque por cima", desc: "A rota se desenha no mapa com o scroll e cada parada vira um cartão postal.", img: "/img/tpl-rota.jpg", w: 1200, h: 750 },
  { slug: "passo", n: "04", name: "Passo", niche: "Loja de tênis", lab: "Template 04 · Loja · tênis de corrida", alt: "Template Passo: tênis preto flutuando ao lado do título Corre leve. Volta inteiro.", desc: "As quatro cores passam de lado com o scroll e as dúvidas viram uma conversa.", img: "/img/tpl-passo.jpg", w: 1200, h: 750 },
  { slug: "shiro", n: "03", name: "Shiro Omakase", niche: "Restaurante", lab: "Template 03 · Restaurante · balcão de omakase", alt: "Template Shiro: balcão de restaurante à meia luz com o título Doze lugares, um só balcão", desc: "Uma cortina se abre na entrada e o menu é servido prato a prato conforme você rola.", img: "/img/tpl-shiro.jpg", w: 1200, h: 750 },
  { slug: "aurora", n: "02", name: "Aurora Arquitetura", niche: "Escritório de arquitetura", lab: "Template 02 · Arquitetura · escritório residencial", alt: "Template Aurora: sala clara com sofá branco ao lado do título Casas que respondem ao sol", desc: "As cotas da planta se desenham com o scroll e a planta vira a foto da casa pronta.", img: "/img/tpl-aurora.jpg", w: 1200, h: 750 },
  { slug: "cafe", n: "01", name: "Grão Torto", niche: "Cafeteria", lab: "Template 01 · Cafeteria · landing de assinatura", alt: "Template Grão Torto: xícara de café em fundo escuro com o título Café torrado na terça", desc: "Landing de assinatura em que os grãos torram do verde ao ponto conforme você rola e as fazendas passam de lado. GSAP, Lenis e imagens geradas com IA.", img: "/img/tpl-cafe-v3.jpg", w: 1200, h: 750 },
];

/** The four shown in the showcase on the home page, in this order. The rest live on /templates. */
const HOME = ["prisma", "shiro", "passo", "rota"];
export const HOME_TEMPLATES: Tpl[] = HOME.map((slug) => TEMPLATES.find((t) => t.slug === slug)!).filter(Boolean);
