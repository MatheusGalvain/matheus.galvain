export type Lang = 'pt' | 'en';
export type SceneKey = 'inicio' | 'sobre' | 'oficio' | 'projetos' | 'contato';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://matheusgalvain.github.io').replace(/\/$/, '');
export const ORDER: SceneKey[] = ['inicio', 'sobre', 'oficio', 'projetos', 'contato'];
export const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

export const LINKS = {
  email: 'matheusgalvain@gmail.com',
  github: 'https://github.com/MatheusGalvain',
  linkedin: 'https://linkedin.com/in/matheusgalvain',
  behance: 'https://www.behance.net/matheusgalvain',
  cv: 'https://drive.google.com/uc?export=download&id=1a7dSfQMU_u3T5UB1_3xtsSly6lpPmNNh',
  drive: {
    c: 'https://drive.google.com/drive/folders/19HMF2iYiOUb6LINh7k5WO_zzH3G9hGVB?usp=sharing',
    w: 'https://drive.google.com/drive/folders/1G_PPVmZpcPVyFTkscWjvFqmE7K_BFbwI?usp=sharing',
    m: 'https://drive.google.com/drive/folders/1Xl3_9R2OpqWQ7ZB7smbVKPn7WbiIILPA?usp=sharing',
  },
};

/** Scene index into the painted textures: amanhecer, campo, atelie, entardecer, noite */
export const SCENE_TEX: Record<SceneKey, number> = { inicio: 4, sobre: 0, oficio: 2, projetos: 3, contato: 1 };

type Scene = { n: string; t: string; l1: string; l2: string; cap: string };
type Project = { g: 'c' | 'w' | 'm'; name: string; img: string; kind: string; platforms: string; stack: string; desc: string; live?: string };

const projectsBase = [
  { g: 'c', name: 'Agroplace', img: 'agroplace', platforms: 'Desktop · Mobile', stack: 'Laravel · PHP · JavaScript', live: 'https://www.agroplace.com.br' },
  { g: 'c', name: 'Smart Solution', img: 'smart', platforms: 'Desktop · Mobile', stack: 'Laravel · PHP · JavaScript' },
  { g: 'c', name: 'Air Perform.', img: 'air', platforms: 'Desktop · Mobile', stack: 'Laravel · PHP · JavaScript' },
  { g: 'c', name: 'Sommer', img: 'sommer', platforms: 'Desktop · Mobile', stack: 'Laravel · PHP · JavaScript', live: 'https://www.sommer.adv.br' },
  { g: 'c', name: 'Doiax', img: 'doiax', platforms: 'Desktop', stack: 'Laravel · PHP · JavaScript' },
  { g: 'w', name: 'Abaak Livrary', img: 'abaak', platforms: 'Web Design · UX/UI', stack: 'Figma · UX/UI' },
  { g: 'w', name: 'GL Fibras', img: 'glfibras', platforms: 'Web Design · UX/UI', stack: 'Figma · UX/UI' },
  { g: 'w', name: 'Três Mestres', img: 'tresmestres', platforms: 'Web Design · UX/UI', stack: 'Figma · UX/UI' },
  { g: 'm', name: 'BillsBid', img: 'billsbid', platforms: 'Mobile · UX/UI', stack: 'Figma · Mobile' },
  { g: 'm', name: 'URI Plants', img: 'uri', platforms: 'Mobile · UX/UI', stack: 'Figma · Mobile' },
] as const;

const projectsText = {
  pt: [
    ['Site em produção', 'Site institucional para o agronegócio, com versões para desktop e celular.'],
    ['Site em produção', 'Site de energia solar com números de impacto e páginas de soluções.'],
    ['Site em produção', 'Site de academia com planos, apresentação e visual escuro em verde.'],
    ['Site em produção', 'Site institucional com foco em apresentação profissional e contato.'],
    ['Plataforma', 'Interface de plataforma com área do usuário, perfis e favoritos.'],
    ['Projeto de treinamento', 'Livraria online com catálogo, detalhes do livro e navegação por coleções.'],
    ['Redesign de treinamento', 'Redesign de provedor de internet com planos e chamada para contato.'],
    ['Redesign de treinamento', 'Redesign de restaurante com cardápio, ambiente e reservas.'],
    ['Projeto universitário', 'App de organização e gestão financeira.'],
    ['Projeto universitário', 'App para a instituição, para os alunos conhecerem mais sobre o universo da biologia.'],
  ],
  en: [
    ['Live website', 'Corporate website for agribusiness, with desktop and mobile versions.'],
    ['Live website', 'Solar energy website with impact numbers and solution pages.'],
    ['Live website', 'Gym website with plans, presentation and a dark green look.'],
    ['Live website', 'Corporate website focused on professional presentation and contact.'],
    ['Platform', 'Platform interface with user area, profiles and favorites.'],
    ['Training project', 'Online bookstore with catalog, book details and collection browsing.'],
    ['Training redesign', 'Redesign for an internet provider with plans and a contact call to action.'],
    ['Training redesign', 'Restaurant redesign with menu, ambience and reservations.'],
    ['University project', 'Personal finance organization and management app.'],
    ['University project', 'App for the university, helping students learn more about biology.'],
  ],
};

const courses = [
  ['NodeJS: crie uma API REST padronizada e escalável', 'Node.js: build a standardized, scalable REST API', 'Node.js · API REST', 'a65fe3c2-835d-4e2f-9d7b-a0adb9e92688'],
  ['REST com NodeJS: API com Express e MySQL', 'REST with Node.js: an API with Express and MySQL', 'Node.js · Express · MySQL', '903b84af-25f3-41f6-ab97-5b4feaa61e02'],
  ['JavaScript: explorando a linguagem', 'JavaScript: exploring the language', 'JavaScript', '5f8d14b2-b44d-410e-91bb-641513cd9956'],
  ['Fundamentos do JavaScript: tipos, variáveis e funções', 'JavaScript fundamentals: types, variables and functions', 'JavaScript', '67d7ed89-c143-4192-866e-abfd4286d275'],
  ['Fundamentos do JavaScript: arrays', 'JavaScript fundamentals: arrays', 'JavaScript', '7cc2af2e-8856-439e-a9c6-74907866eeb7'],
  ['JavaScript: objetos', 'JavaScript: objects', 'JavaScript', '3e1bd1ea-a2fb-40c3-a964-dd5719fc52e2'],
  ['Expressões Regulares: capturando textos de forma mágica', 'Regular expressions: capturing text like magic', 'Regex · JavaScript', '21a90c14-be37-47cb-a04a-24789324b32f'],
  ['HTTP: entendendo a web por baixo dos panos', 'HTTP: understanding the web under the hood', 'HTTP · Web', '3b46ea37-eb76-4bc7-b2d7-af92718a2e5f'],
  ['Git e GitHub: controle e compartilhe seu código', 'Git and GitHub: version and share your code', 'Git · GitHub', '16673a2f-6f32-4469-9b87-165ded2f4645'],
  ['Organização de Equipes Ágeis: os papéis existentes em uma equipe', 'Agile team organization: the roles within a team', 'Agile · Scrum', '90133691-40b9-4a7b-a88f-2c616654c4e4'],
];

const tools = {
  pt: [['A base com', 'HTML & CSS', 'Estrutura semântica, layout responsivo e acessibilidade desde o início.'], ['Lógica em', 'JavaScript', 'Interações e a cola que dá vida às interfaces.'], ['Código seguro com', 'TypeScript', 'Tipos que avisam antes de quebrar e deixam o projeto fácil de manter.'], ['Interfaces em', 'React', 'Componentes reutilizáveis, do botão simples ao produto inteiro.'], ['Sites rápidos com', 'Next.js', 'Renderização no servidor, SEO de verdade e performance desde o primeiro carregamento.'], ['Movimento com', 'GSAP', 'Scroll, texto e transições com intenção, como as deste site.'], ['Profundidade com', 'WebGL', 'Shaders e cenas em camadas, como o vale que você está vendo.'], ['Agilidade com', 'Bootstrap', 'Grids e componentes prontos para entregar rápido.'], ['Rascunhos no', 'Figma', 'Do primeiro esboço ao protótipo clicável, antes da primeira linha de código.'], ['APIs com', 'Node.js', 'Integrações e serviços REST que conversam com o resto do sistema.'], ['Servidores com', 'PHP', 'A base do back-end, onde tudo começou.'], ['Bastidores em', 'Laravel', 'Back-end, banco de dados e importação de dados.'], ['Scripts em', 'Python', 'Automações e scripts para o dia a dia.'], ['Dados com', 'MySQL', 'Modelagem de banco, consultas e importação de dados.'], ['Versões com', 'Git', 'Histórico, branches e trabalho em equipe no GitHub.']],
  en: [['The basics with', 'HTML & CSS', 'Semantic structure, responsive layout and accessibility from the start.'], ['Logic in', 'JavaScript', 'Interactions and the glue that brings interfaces to life.'], ['Safe code with', 'TypeScript', 'Types that warn before things break and keep projects easy to maintain.'], ['Interfaces in', 'React', 'Reusable components, from a simple button to a whole product.'], ['Fast sites with', 'Next.js', 'Server rendering, real SEO and performance from the first load.'], ['Motion with', 'GSAP', 'Scroll, type and transitions with intent, like the ones on this site.'], ['Depth with', 'WebGL', 'Shaders and layered scenes, like the valley you are looking at.'], ['Speed with', 'Bootstrap', 'Ready-made grids and components to ship fast.'], ['Sketches in', 'Figma', 'From the first sketch to a clickable prototype, before any code.'], ['APIs with', 'Node.js', 'REST services and integrations that talk to the rest of the system.'], ['Servers with', 'PHP', 'The back-end foundation where it all started.'], ['Back stage in', 'Laravel', 'Back end, databases and data imports.'], ['Scripts in', 'Python', 'Automations and everyday scripts.'], ['Data with', 'MySQL', 'Database modeling, queries and data imports.'], ['Versions with', 'Git', 'History, branches and teamwork on GitHub.']],
};

const dict = {
  pt: {
    htmlLang: 'pt-BR',
    path: '/',
    meta: {
      title: 'Matheus Galvain — Desenvolvedor Front-end e UX/UI',
      description: 'Portfólio de Matheus Galvain, desenvolvedor front-end e UX/UI formado em Ciência da Computação. Sites e interfaces rápidos e acessíveis com React, Next.js, Laravel e GSAP.',
      ogAlt: 'Matheus Galvain — Desenvolvedor Front-end e UX/UI',
      jobTitle: 'Desenvolvedor Front-end e UX/UI',
    },
    skip: 'Pular para o conteúdo',
    nav: { label: 'Cenas', sobre: 'Sobre', oficio: 'Ofício', projetos: 'Projetos', contato: 'Vamos conversar' },
    langLabel: 'Idioma',
    scenes: {
      inicio: { n: 'I', t: 'Noite', l1: '<i>Olá,</i> <span class="up">eu sou</span>', l2: '<i>Matheus</i> <span class="up">Galvain</span>', cap: 'Desenvolvedor front-end e UX/UI. Transformo ideias em sites e interfaces rápidos, acessíveis e bem acabados.' },
      sobre: { n: 'II', t: 'Amanhecer', l1: '<i>Do</i> <span class="up">design</span>', l2: '<i>ao</i> <span class="up">código</span>', cap: 'Comecei no back-end com PHP e Laravel. Hoje atuo em front-end e UX/UI, do protótipo no Figma à entrega em produção.' },
      oficio: { n: 'III', t: 'Meio-dia', l1: '<span class="up">Ferramentas</span> <i>do</i>', l2: '<i>meu</i> <span class="up">ateliê</span>', cap: 'Quinze ferramentas, um ofício. Passe o mouse nos nomes abaixo.' },
      projetos: { n: 'IV', t: 'Entardecer', l1: '<i>Trabalhos</i>', l2: '<span class="up">selecionados</span>', cap: '' },
      contato: { n: 'V', t: 'Novo dia', l1: '<i>Vamos criar</i> <span class="up">algo</span>', l2: '<i>juntos?</i>', cap: 'Aberto a projetos, parcerias e vagas. Me chame por onde preferir.' },
    } as Record<SceneKey, Scene>,
    rail: { label: 'Localização no vale', names: { inicio: 'Início', sobre: 'Sobre', oficio: 'Ofício', projetos: 'Projetos', contato: 'Contato' } as Record<SceneKey, string> },
    next: 'Próxima cena', home: 'Voltar ao início', scroll: 'Role para explorar', sound: 'Som ambiente',
    cta: { projects: 'Ver projetos', cv: 'Baixar currículo' },
    degree: { title: 'Bacharel em Ciência da Computação', sub: 'URI · 2025 · ver diploma', aria: 'Ver diploma: Bacharel em Ciência da Computação, URI, 2025', cap: 'URI · Universidade Regional Integrada · 2025', alt: 'Diploma de Bacharel em Ciência da Computação pela URI', close: 'Fechar' },
    courses: { btn: 'cursos complementares', kicker: 'Alura · Certificado de conclusão', link: 'Ver credencial', prev: 'Anterior', next: 'Próximo', close: 'Fechar', title: 'Cursos complementares' },
    tools: { label: 'Ferramentas' },
    work: { kicker: 'Entardecer · Projetos', tabs: { c: 'Clientes', w: 'Estudos', m: 'Acadêmicos' }, tabsLabel: 'Tipo de projeto', open: 'Ver projeto', live: 'Ver site no ar', drive: 'Ver mais no Drive', back: 'Voltar', role: { c: 'Desenvolvimento em Laravel na empresa: banco de dados, importação de dados e publicação do site.', w: 'Design de interface (UX/UI), do wireframe ao protótipo navegável.', m: 'Design de interface (UX/UI), do wireframe ao protótipo navegável.' } },
    contact: { email: 'E-mail', name: 'Nome', namePh: 'Seu nome', mailPh: 'voce@email.com', msg: 'Mensagem', msgPh: 'Conte um pouco sobre o projeto', note: 'Seu e-mail abre com a mensagem pronta.', send: 'Enviar mensagem', invalid: 'Preencha nome, e-mail válido e mensagem.', opening: 'Abrindo seu e-mail… se não abrir, escreva para matheusgalvain@gmail.com', subject: 'Contato pelo portfólio — ', socialLabel: 'Redes e contato' },
  },
  en: {
    htmlLang: 'en',
    path: '/en/',
    meta: {
      title: 'Matheus Galvain — Front-end & UX/UI Developer',
      description: 'Portfolio of Matheus Galvain, a front-end and UX/UI developer with a Computer Science degree. Fast, accessible websites and interfaces with React, Next.js, Laravel and GSAP.',
      ogAlt: 'Matheus Galvain — Front-end & UX/UI Developer',
      jobTitle: 'Front-end & UX/UI Developer',
    },
    skip: 'Skip to content',
    nav: { label: 'Scenes', sobre: 'About', oficio: 'Craft', projetos: 'Work', contato: 'Let’s talk' },
    langLabel: 'Language',
    scenes: {
      inicio: { n: 'I', t: 'Night', l1: '<i>Hello,</i> <span class="up">I am</span>', l2: '<i>Matheus</i> <span class="up">Galvain</span>', cap: 'Front-end and UX/UI developer. I turn ideas into fast, accessible, well-crafted websites and interfaces.' },
      sobre: { n: 'II', t: 'Dawn', l1: '<i>From</i> <span class="up">design</span>', l2: '<i>to</i> <span class="up">code</span>', cap: 'I started on the back end with PHP and Laravel. Today I work on front-end and UX/UI, from the Figma prototype to production.' },
      oficio: { n: 'III', t: 'Noon', l1: '<span class="up">Tools</span> <i>of</i>', l2: '<i>my</i> <span class="up">workshop</span>', cap: 'Fifteen tools, one craft. Hover the names below.' },
      projetos: { n: 'IV', t: 'Dusk', l1: '<i>Selected</i>', l2: '<span class="up">work</span>', cap: '' },
      contato: { n: 'V', t: 'New day', l1: '<i>Let’s create</i> <span class="up">something</span>', l2: '<i>together?</i>', cap: 'Open to projects, partnerships and roles. Reach me wherever you prefer.' },
    } as Record<SceneKey, Scene>,
    rail: { label: 'Location in the valley', names: { inicio: 'Home', sobre: 'About', oficio: 'Craft', projetos: 'Work', contato: 'Contact' } as Record<SceneKey, string> },
    next: 'Next scene', home: 'Back to start', scroll: 'Scroll to explore', sound: 'Ambient sound',
    cta: { projects: 'See projects', cv: 'Download résumé' },
    degree: { title: 'Bachelor of Computer Science', sub: 'URI · 2025 · view diploma', aria: 'View diploma: Bachelor of Computer Science, URI, 2025', cap: 'URI · Regional Integrated University, Brazil · 2025', alt: 'Bachelor of Computer Science diploma from URI', close: 'Close' },
    courses: { btn: 'additional courses', kicker: 'Alura · Certificate of completion', link: 'View credential', prev: 'Previous', next: 'Next', close: 'Close', title: 'Additional courses' },
    tools: { label: 'Tools' },
    work: { kicker: 'Dusk · Work', tabs: { c: 'Clients', w: 'Studies', m: 'Academic' }, tabsLabel: 'Project type', open: 'View project', live: 'Visit live site', drive: 'More on Drive', back: 'Back', role: { c: 'Laravel development at the company: database, data import and site launch.', w: 'Interface design (UX/UI), from wireframe to clickable prototype.', m: 'Interface design (UX/UI), from wireframe to clickable prototype.' } },
    contact: { email: 'Email', name: 'Name', namePh: 'Your name', mailPh: 'you@email.com', msg: 'Message', msgPh: 'Tell me a little about the project', note: 'Your email app opens with the message ready.', send: 'Send message', invalid: 'Please fill in your name, a valid email and a message.', opening: 'Opening your email… if it doesn’t open, write to matheusgalvain@gmail.com', subject: 'Portfolio contact — ', socialLabel: 'Social and contact' },
  },
};

export function getContent(lang: Lang) {
  const d = dict[lang];
  const projects: Project[] = projectsBase.map((p, i) => ({ ...p, kind: projectsText[lang][i][0], desc: projectsText[lang][i][1] }));
  const courseList = courses.map(([pt, en, tag, id]) => ({ title: lang === 'en' ? en : pt, tag, url: `https://cursos.alura.com.br/certificate/${id}` }));
  return { ...d, lang, projects, courseList, toolList: tools[lang] };
}
export type Content = ReturnType<typeof getContent>;
