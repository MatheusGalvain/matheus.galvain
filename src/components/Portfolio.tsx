import { getContent, LINKS, ORDER, ROMAN, SITE_URL, type Lang, type SceneKey } from '@/lib/content';
import Boot from './Boot';

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6" /></svg>
);
const html = (s: string) => ({ __html: s });

function Title({ as: Tag, id, l1, l2 }: { as: 'h1' | 'h2'; id: string; l1: string; l2: string }) {
  return (
    <Tag className="title" id={id}>
      <span className="ln"><span className="in" dangerouslySetInnerHTML={html(l1)} /></span>{' '}
      <span className="ln"><span className="in" dangerouslySetInnerHTML={html(l2)} /></span>
    </Tag>
  );
}

function Next({ c, from }: { c: ReturnType<typeof getContent>; from: SceneKey }) {
  const to = ORDER[(ORDER.indexOf(from) + 1) % ORDER.length];
  return (
    <a className="go" href={`#${to}`} data-go={to} aria-label={`${c.next}: ${c.rail.names[to]}`}><Arrow /></a>
  );
}

const ICONS = {
  email: <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"><path d="M3 5.5h18v13H3z" /><path d="m3.5 6 8.5 7 8.5-7" /></svg>,
  github: <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>,
  linkedin: <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>,
  behance: <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M6.938 4.503c.702 0 1.34.06 1.92.188.577.13 1.07.33 1.485.61.41.28.733.65.96 1.12.225.47.34 1.05.34 1.73 0 .74-.17 1.36-.507 1.86-.338.5-.837.9-1.502 1.22.906.26 1.576.72 2.022 1.37.448.66.665 1.45.665 2.36 0 .75-.13 1.39-.41 1.93-.28.55-.67 1-1.16 1.35-.48.348-1.05.6-1.67.767-.61.165-1.252.254-1.91.254H0V4.51h6.938v-.007zM16.94 16.665c.44.428 1.073.643 1.894.643.59 0 1.1-.148 1.53-.447.424-.29.68-.61.78-.94h2.588c-.403 1.28-1.048 2.2-1.9 2.75-.85.56-1.884.83-3.08.83-.837 0-1.584-.13-2.272-.4-.673-.27-1.24-.65-1.72-1.14-.464-.49-.823-1.08-1.077-1.77-.253-.69-.373-1.45-.373-2.27 0-.803.135-1.54.403-2.23.27-.7.644-1.28 1.12-1.79.495-.51 1.063-.9 1.736-1.194s1.4-.433 2.22-.433c.91 0 1.69.164 2.38.523.67.34 1.22.82 1.66 1.4.44.586.75 1.26.94 2.02.19.75.25 1.54.21 2.38h-7.69c0 .84.28 1.632.71 2.065l-.08.03zm-10.24.05c.317 0 .62-.03.906-.093.29-.06.548-.165.763-.3.21-.135.39-.328.52-.583.13-.24.19-.57.19-.96 0-.78-.22-1.33-.66-1.67-.44-.33-1.03-.49-1.75-.49H3.24v4.1H6.7v-.007zm-.18-6.3c.6 0 1.1-.14 1.48-.43.38-.28.56-.74.56-1.36 0-.34-.06-.62-.18-.84-.13-.22-.3-.39-.5-.51-.21-.13-.45-.21-.72-.26-.27-.05-.55-.07-.84-.07H3.24v3.47h3.28v.001zm11.05-.97c-.72 0-1.25.23-1.6.68-.34.45-.53.96-.56 1.54h4.37c-.07-.62-.29-1.12-.65-1.53-.35-.42-.87-.65-1.54-.65zm-1.93-4.98h5.4v1.31h-5.4V4.465z" /></svg>,
};

export default function Portfolio({ lang }: { lang: Lang }) {
  const c = getContent(lang);
  const S = c.scenes;

  const data = {
    lang,
    scenes: Object.fromEntries(ORDER.map(k => [k, { n: S[k].n, t: S[k].t }])),
    names: c.rail.names,
    tools: c.toolList,
    projects: c.projects.map(p => ({ g: p.g, name: p.name, img: p.img, kind: p.kind, stack: p.stack, platforms: p.platforms, desc: p.desc, live: p.live || '' })),
    role: c.work.role,
    drive: LINKS.drive,
    msg: { next: c.next, home: c.home, invalid: c.contact.invalid, opening: c.contact.opening, subject: c.contact.subject, open: c.work.open },
    email: LINKS.email,
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: 'Matheus Galvain',
        jobTitle: c.meta.jobTitle,
        url: `${SITE_URL}${c.path}`,
        image: `${SITE_URL}/og.jpg`,
        email: `mailto:${LINKS.email}`,
        sameAs: [LINKS.github, LINKS.linkedin, LINKS.behance],
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'URI — Universidade Regional Integrada do Alto Uruguai e das Missões' },
        hasCredential: { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: c.degree.title },
        knowsAbout: c.toolList.map(t => t[1]),
      },
      { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL, name: 'Matheus Galvain', inLanguage: c.htmlLang, author: { '@id': `${SITE_URL}/#person` } },
    ],
  };

  return (
    <>
      <a className="skip" href="#main">{c.skip}</a>
      <img className="poster" id="poster" src="/img/scenes/noite-768.webp" srcSet="/img/scenes/noite-768.webp 768w, /img/scenes/noite-1152.webp 1152w, /img/scenes/noite-1792.webp 1792w" sizes="(min-aspect-ratio: 7/4) 100vw, 175vh" alt="" width={1792} height={1024} fetchPriority="high" decoding="async" />
      <canvas id="gl" aria-hidden="true" />
      <canvas id="petals" aria-hidden="true" />
      <div className="rays" id="rays" aria-hidden="true" />
      <div className="scrim" aria-hidden="true" />
      <div className="vig" id="vig" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <div className="pmist" aria-hidden="true" />

      <div className="ui" id="ui">
        <header>
          <a className="logo" href="#inicio" data-go="inicio"><i>Matheus</i> <b>Galvain</b></a>
          <nav aria-label={c.nav.label}>
            <a href="#sobre" data-go="sobre">{c.nav.sobre}</a>
            <a href="#oficio" data-go="oficio">{c.nav.oficio}</a>
            <a href="#projetos" data-go="projetos">{c.nav.projetos}</a>
            <a className="pill" href="#contato" data-go="contato">{c.nav.contato}</a>
          </nav>
          <div className="lang" role="group" aria-label={c.langLabel}>
            <a href="/" hrefLang="pt-BR" lang="pt-BR" aria-current={lang === 'pt' ? 'page' : undefined} aria-label="Português" data-lang>PT</a>
            <a href="/en/" hrefLang="en" lang="en" aria-current={lang === 'en' ? 'page' : undefined} aria-label="English" data-lang>EN</a>
          </div>
        </header>

        <main id="main" tabIndex={-1}>
          {/* I · início */}
          <section className="scene hero on" id="inicio" data-k="inicio" aria-labelledby="t-inicio">
            <Title as="h1" id="t-inicio" l1={S.inicio.l1} l2={S.inicio.l2} />
            <p className="cap fx">{S.inicio.cap}</p>
            <div className="cta fx">
              <a className="c1" href="#projetos" data-go="projetos">{c.cta.projects}</a>
              <a className="c2" href={LINKS.cv} target="_blank" rel="noopener">
                {c.cta.cv}
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v12M6 11l6 6 6-6M5 20h14" /></svg>
              </a>
            </div>
          </section>

          {/* II · sobre */}
          <section className="scene hero" id="sobre" data-k="sobre" aria-labelledby="t-sobre" inert>
            <Title as="h2" id="t-sobre" l1={S.sobre.l1} l2={S.sobre.l2} />
            <p className="cap fx">{S.sobre.cap}</p>
            <button className="dipl fx" id="seal" type="button" aria-label={c.degree.aria} aria-haspopup="dialog">
              <span className="th" aria-hidden="true"><img src="/img/diploma-thumb.webp" alt="" width={120} height={85} loading="lazy" decoding="async" /></span>
              <span className="tx"><b>{c.degree.title}</b><small>{c.degree.sub}</small></span>
              <span className="ar" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8" /></svg></span>
            </button>
            <button className="more fx" id="crsBtn" type="button" aria-haspopup="dialog"><span>+ {c.courseList.length}</span> <em>{c.courses.btn}</em></button>
            <Next c={c} from="sobre" />
          </section>

          {/* III · ofício */}
          <section className="scene hero" id="oficio" data-k="oficio" aria-labelledby="t-oficio" inert>
            <Title as="h2" id="t-oficio" l1={S.oficio.l1} l2={S.oficio.l2} />
            <p className="cap fx" id="ofiCap">{S.oficio.cap}</p>
            <ul className="pills fx" aria-label={c.tools.label}>
              {c.toolList.map((t, i) => (
                <li key={t[1]}><button type="button" data-t={i} title={t[2]}>{t[1]}</button></li>
              ))}
            </ul>
            <Next c={c} from="oficio" />
          </section>

          {/* IV · projetos */}
          <section className="scene pwrap" id="projetos" data-k="projetos" aria-labelledby="t-projetos" inert>
            <div className="pleft">
              <p className="pkick"><i>IV</i> {c.work.kicker}</p>
              <h2 className="ptitle" id="t-projetos">
                <span className="ln" dangerouslySetInnerHTML={html(S.projetos.l1)} />
                <span className="ln" dangerouslySetInnerHTML={html(S.projetos.l2)} />
              </h2>
              <div className="ptabs" role="group" aria-label={c.work.tabsLabel}>
                {(['c', 'w', 'm'] as const).map(g => (
                  <button key={g} type="button" data-g={g} aria-pressed={g === 'c'}>{c.work.tabs[g]}</button>
                ))}
              </div>
              <ol className="pindex">
                {c.projects.map((p, i) => (
                  <li key={p.name} data-g={p.g} hidden={p.g !== 'c' || undefined}>
                    <button type="button" data-p={i} className={i === 0 ? 'on' : undefined} aria-haspopup="dialog">
                      <span className="pn" aria-hidden="true">{ROMAN[i]}</span><span className="pt">{p.name}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
            <button className="gcard" type="button" id="feat" aria-label={`${c.work.open}: ${c.projects[0].name}`} aria-haspopup="dialog">
              <span className="thumb">
                {c.projects.map((p, i) => (
                  <img key={p.img} data-src={`/img/p/${p.img}.webp`} alt="" width={801} height={650} data-p={i} decoding="async" />
                ))}
              </span>
              {c.projects.map((p, i) => (
                <span key={p.name} className={`finfo${i === 0 ? ' on' : ''}`} data-p={i}>
                  <span className="row"><span className="num">{ROMAN[i]} · {p.kind}</span><span className="arr" aria-hidden="true">↗</span></span>
                  <small>{p.stack}</small>
                  <span className="fdesc">{p.desc}</span>
                  <span className="fopen">{c.work.open}</span>
                </span>
              ))}
            </button>
          </section>

          {/* V · contato */}
          <section className="scene hero" id="contato" data-k="contato" aria-labelledby="t-contato" inert>
            <Title as="h2" id="t-contato" l1={S.contato.l1} l2={S.contato.l2} />
            <p className="cap fx">{S.contato.cap}</p>
            <div className="contact fx">
              <ul className="socials" aria-label={c.contact.socialLabel}>
                <li><a href={`mailto:${LINKS.email}`} aria-label={`${c.contact.email}: ${LINKS.email}`}>{ICONS.email}<span>{c.contact.email}</span></a></li>
                <li><a href={LINKS.github} target="_blank" rel="noopener me" aria-label="GitHub">{ICONS.github}<span>GitHub</span></a></li>
                <li><a href={LINKS.linkedin} target="_blank" rel="noopener me" aria-label="LinkedIn">{ICONS.linkedin}<span>LinkedIn</span></a></li>
                <li><a href={LINKS.behance} target="_blank" rel="noopener me" aria-label="Behance">{ICONS.behance}<span>Behance</span></a></li>
              </ul>
              <form className="cform" id="cform" noValidate action={`mailto:${LINKS.email}`} method="post" encType="text/plain">
                <div className="crow">
                  <label htmlFor="cf-name">{c.contact.name}<input id="cf-name" name="name" autoComplete="name" required placeholder={c.contact.namePh} /></label>
                  <label htmlFor="cf-mail">{c.contact.email}<input id="cf-mail" name="email" type="email" autoComplete="email" required placeholder={c.contact.mailPh} /></label>
                </div>
                <label htmlFor="cf-msg">{c.contact.msg}<textarea id="cf-msg" name="message" rows={2} required placeholder={c.contact.msgPh} /></label>
                <div className="cact">
                  <span className="cnote" id="cnote" aria-live="polite">{c.contact.note}</span>
                  <button type="submit">{c.contact.send} <span aria-hidden="true">→</span></button>
                </div>
              </form>
            </div>
          </section>
        </main>

        <nav className="rail" aria-label={c.rail.label}>
          <span className="now" id="railNow" aria-hidden="true"><i>I</i>{S.inicio.t}</span>
          <span className="track" aria-hidden="true"><span className="fill" id="railFill" /><span className="orb2" id="railOrb" /></span>
          <ol>
            {ORDER.map(k => (
              <li key={k}>
                <a href={`#${k}`} data-go={k} className={k === 'inicio' ? 'on' : undefined} aria-current={k === 'inicio' ? 'step' : undefined} aria-label={`${S[k].n} · ${S[k].t} · ${c.rail.names[k]}`}><b aria-hidden="true">{S[k].n}</b></a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="corner">
          <span>{c.scroll}</span><i aria-hidden="true" />
          <button className="sound" id="sound" type="button" aria-pressed="false" aria-label={c.sound}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5Z" /><path className="w" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" /><path className="x" d="m16 10 4 4m0-4-4 4" /></svg>
          </button>
        </div>
      </div>

      {/* diploma */}
      <dialog className="dlg" id="dip" aria-labelledby="dipCap">
        <figure>
          <img className="frame" data-src="/img/diploma.webp" alt={c.degree.alt} width={1209} height={855} />
          <figcaption id="dipCap"><b>{c.degree.title}</b>{c.degree.cap}</figcaption>
          <button type="button" className="btn" data-close>{c.degree.close}</button>
        </figure>
      </dialog>

      {/* cursos */}
      <dialog className="dlg" id="crs" aria-label={c.courses.title}>
        <figure>
          <div className="papers" id="papers">
            {c.courseList.map((k, i) => (
              <article key={k.url} className={`paper${i === 0 ? ' on' : ''}`} data-c={i} data-url={k.url} aria-hidden={i === 0 ? undefined : true}>
                <span className="k">{c.courses.kicker}</span>
                <h3>{k.title}</h3>
                <span className="orn" aria-hidden="true">✦</span>
                <span className="tg">{k.tag}</span>
                <span className="no">Nº {String(i + 1).padStart(2, '0')}</span>
                <span className="sg">Matheus Galvain</span>
              </article>
            ))}
          </div>
          <div className="crsnav">
            <button type="button" className="btn" id="crsPrev" aria-label={c.courses.prev}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg></button>
            <span id="crsCount" aria-live="polite">01 / {String(c.courseList.length).padStart(2, '0')}</span>
            <button type="button" className="btn" id="crsNext" aria-label={c.courses.next}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
          </div>
          <div className="dact">
            <a className="btn solid" id="crsLink" href={c.courseList[0].url} target="_blank" rel="noopener">{c.courses.link} <span aria-hidden="true">↗</span></a>
            <button type="button" className="btn" data-close>{c.courses.close}</button>
          </div>
        </figure>
      </dialog>

      {/* projeto */}
      <dialog className="dlg" id="pmodal" aria-labelledby="mt">
        <div className="sheet">
          <small id="mr" />
          <h2 id="mt" />
          <p className="mg" id="mg" />
          <p className="mrole" id="mrole" />
          <img className="mimg" id="mimg" alt="" width={801} height={650} />
          <p className="mdesc" id="md" />
          <div className="dact">
            <a id="mlive" className="btn goldb" href="#" target="_blank" rel="noopener" hidden>{c.work.live} <span aria-hidden="true">↗</span></a>
            <a id="mlink" className="btn" href="#" target="_blank" rel="noopener">{c.work.drive} <span aria-hidden="true">↗</span></a>
            <button type="button" className="btn solid" data-close>{c.work.back}</button>
          </div>
        </div>
      </dialog>

      <script type="application/json" id="mg-data" dangerouslySetInnerHTML={html(JSON.stringify(data).replace(/</g, '\\u003c'))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={html(JSON.stringify(jsonLd).replace(/</g, '\\u003c'))} />
      <Boot />
    </>
  );
}
