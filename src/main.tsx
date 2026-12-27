import React, { lazy, Suspense, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { useTranslation } from 'react-i18next'
import './i18n'
import '@fontsource-variable/geist'
import '@fontsource-variable/jetbrains-mono'
import './index.css'
import { assetUrl } from './lib/assetUrl'
import { expertise, tools } from './content/expertise'
import { education, experience } from './content/experience'
import {
  projects,
  featured,
  additional,
  studyIds,
  route,
  socraScreens,
  wasteEvidence,
  type Study,
  type Project,
} from './content/projects'
import { socials } from './content/socials'
const Viewer = lazy(() => import('./components/Viewer'))
const paths = {
  layers: 'M2 7L12 2L22 7L12 12Z M2 12L12 17L22 12 M2 17L12 22L22 17',
  chart: 'M3 3V21H21 M8 16V12 M13 16V6 M18 16V9',
  cube: 'M12 2L22 7V17L12 22L2 17V7Z M2 7L12 12L22 7 M12 12V22',
  database:
    'M3 6C3 1 21 1 21 6S3 11 3 6V18C3 23 21 23 21 18V6 M3 12C3 17 21 17 21 12',
  server: 'M2 4H22V10H2Z M2 14H22V20H2Z M6 7H7 M6 17H7',
  code: 'M7 7L2 12L7 17 M17 7L22 12L17 17 M14 3L10 21',
  arrow: 'M4 12H20M14 6L20 12L14 18',
  down: 'M12 3V16M6 10L12 16L18 10 M4 17V21H20V17',
  menu: 'M3 6H21 M3 12H21 M3 18H21',
  mail: 'M2 5H22V19H2Z M2 6L12 13L22 6',
  file: 'M5 2H14L19 7V22H5Z M14 2V7H19 M9 12H15 M9 16H15',
  moon: 'M21 13A9 9 0 1 1 11 3A7 7 0 0 0 21 13Z',
  sun: 'M17 12A5 5 0 1 1 7 12A5 5 0 1 1 17 12 M12 2V4 M12 20V22 M2 12H4 M20 12H22 M5 5L6 6 M18 18L19 19 M5 19L6 18 M18 6L19 5',
  LinkedIn:
    'M3 9H6V21H3Z M6 4.5A1.5 1.5 0 1 1 3 4.5A1.5 1.5 0 1 1 6 4.5 M10 21V9H13V11C16 7 21 9 21 14V21H18V15C18 11 13 11 13 15V21Z',
  GitHub:
    'M9 22V19C5 20 5 17 3 16 M15 22V19Q15 17 14 16C21 15 22 9 19 6Q20 4 19 2L15 4Q12 3 9 4L5 2Q4 4 5 6C2 9 3 15 10 16Q9 17 9 19',
  external: 'M14 3H21V10 M21 3L11 13 M10 5H4V20H19V14',
  calendar: 'M3 5H21V21H3Z M3 10H21 M8 3V7 M16 3V7',
}
function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d={paths[name]} />
    </svg>
  )
}
function Tags({ items }: { items: readonly string[] }) {
  return (
    <ul className="tags">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function CV() {
  const { t, i18n } = useTranslation()
  return (
    <a
      className="btn cv"
      aria-label={t('cv')}
      download
      href={assetUrl('cv/cv-' + i18n.language + '.pdf')}
    >
      <Icon name="down" />
      {t('cv')}
    </a>
  )
}
function Header() {
  const { t, i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(
    () => localStorage.getItem('theme') === 'dark',
  )
  useEffect(() => {
    const theme = dark ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
    document
      .querySelector('meta[name=theme-color]')
      ?.setAttribute('content', dark ? '#101827' : '#f8fafc')
  }, [dark])
  function switchLang() {
    const lang = i18n.language === 'en' ? 'fr' : 'en'
    document.documentElement.lang = lang
    localStorage.setItem('lang', lang)
    const link = new URL(location.href)
    link.searchParams.set('lang', lang)
    history.replaceState(null, '', link)
    void i18n.changeLanguage(lang)
  }
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false)
          document.getElementById('menu')?.focus()
        }
      }}
    >
      <div className="wrap bar">
        <a
          className="brand"
          href="#home"
          aria-label={t('nav.home')}
          onClick={() => setOpen(false)}
        >
          B<span>E</span>B
        </a>
        <button
          className="menu"
          id="menu"
          aria-expanded={open}
          aria-controls="links"
          aria-label={t('nav.menu')}
          onClick={() => setOpen(!open)}
        >
          <Icon name="menu" />
        </button>
        <nav id="links" className={open ? 'open' : ''}>
          {['projects', 'experience', 'skills', 'about', 'contact'].map((k) => (
            <a href={'#' + k} key={k} onClick={() => setOpen(false)}>
              {t('nav.' + k)}
            </a>
          ))}
        </nav>
        <div className="tools">
          <button onClick={switchLang} aria-label={t('nav.lang')}>
            {i18n.language === 'en' ? 'FR' : 'EN'}
          </button>
          <button
            aria-pressed={dark}
            aria-label={t('nav.dark')}
            onClick={() => setDark(!dark)}
          >
            <Icon name={dark ? 'sun' : 'moon'} />
          </button>
          <CV />
        </div>
      </div>
    </header>
  )
}
function CopyEmail() {
  const { t } = useTranslation()
  const [copied, setCopied] = useState(false)
  return (
    <button
      className="source"
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(t('email'))
          setCopied(true)
          window.setTimeout(() => setCopied(false), 2200)
        } catch {
          window.prompt(t('copy'), t('email'))
        }
      }}
    >
      {t(copied ? 'copied' : 'copy')}
    </button>
  )
}
function Social({ full = false }: { full?: boolean }) {
  const { t } = useTranslation()
  return (
    <div className="social">
      {socials.map((s) => (
        <a key={s.label} href={s.url}>
          <Icon name={s.label} />
          {s.label}
        </a>
      ))}
      <a href={'mailto:' + t('email')}>
        <Icon name="mail" />
        {full ? t('email') : t('mail')}
      </a>
      {full && (
        <>
          <CopyEmail />
          <CV />
        </>
      )}
    </div>
  )
}
function Hero() {
  const { t } = useTranslation()
  return (
    <section id="home" className="hero">
      <div className="wrap">
        <div>
          <div className="status">{t('availability')}</div>
          <h1>
            {t('name')} <span>{t('surname')}</span>
          </h1>
          <p className="role">{t('role')}</p>
          <p className="intro">{t('intro')}</p>
          <p>{t('context')}</p>
          <div className="facts">
            <span>{t('location')}</span>
          </div>
          <div className="actions">
            <a href="#projects" className="btn primary">
              {t('explore')}
              <Icon name="arrow" />
            </a>
            <CV />
          </div>
          <Social />
        </div>
        <img
          className="portrait"
          src={assetUrl('images/portrait.jpeg')}
          alt={t('photo')}
        />
      </div>
    </section>
  )
}
function Actions({ id, inside = false }: { id: Project; inside?: boolean }) {
  const { t } = useTranslation()
  const p = projects[id]
  return (
    <div className="actions">
      {'live' in p && (inside || id !== 'waste') && (
        <a className="btn primary" href={p.live}>
          <Icon name="external" />
          {t(id === 'waste' ? 'demo' : 'live')}
        </a>
      )}
      {!inside && (id === 'orbit' || id === 'delege') && (
        <a
          className="btn primary"
          href={route(id) + (id === 'orbit' ? '/viewer' : '/demo')}
        >
          {t(id === 'orbit' ? 'explore3d' : 'seeDemo')}
          <Icon name="arrow" />
        </a>
      )}
      {!inside && id !== 'applyr' && id !== 'air' && (
        <a
          className={
            'btn ' + (id === 'food' || id === 'waste' ? 'primary' : '')
          }
          href={route(id) + (id === 'delege' ? '/architecture' : '')}
        >
          {t(id === 'delege' ? 'architecture' : 'study')}
        </a>
      )}
      {'github' in p && (
        <a className="source" href={p.github}>
          <Icon name="GitHub" />
          GitHub
        </a>
      )}
      {inside && id === 'waste' && (
        <a className="source" href={wasteEvidence}>
          {t('evidence')}
        </a>
      )}
    </div>
  )
}
function Demo({ id }: { id: 'socra' | 'delege' }) {
  const { t } = useTranslation()
  const [i, setI] = useState(0)
  const [scenario, setScenario] = useState(0)
  const socra = id === 'socra'
  const part = (key: string) => t(id + '.' + key).split(';')[i]
  const ids = [
    ['questions', 'answers'],
    ['products', 'stock'],
    ['returns', 'missing'],
    ['handoff', 'transfer'],
  ][scenario]
  return (
    <div className={'demo ' + id}>
      {!socra && (
        <label className="scenario">
          {t('delege.sample')}
          <select
            value={scenario}
            onChange={(e) => setScenario(Number(e.target.value))}
          >
            {t('delege.scenarios')
              .split(';')
              .map((v, j) => (
                <option key={v} value={j}>
                  {v}
                </option>
              ))}
          </select>
        </label>
      )}
      <div className="switch">
        {t(socra ? 'socra.modes' : 'delege.languages')
          .split(';')
          .map((v, j) => (
            <button key={v} aria-pressed={i === j} onClick={() => setI(j)}>
              {v}
            </button>
          ))}
      </div>
      {socra ? (
        <div className="dialogue" aria-live="polite">
          <small>{t('socra.guide')}</small>
          <b>{part('prompts')}</b>
          <p>{part('replies')}</p>
          <details>
            <summary>{t('socra.reference')}</summary>
            <code>@task(retries=2, retry_delay_seconds=10)</code>
          </details>
          <a href={assetUrl(socraScreens[i])} target="_blank" rel="noreferrer">
            {t('socra.original')} ↗
          </a>
        </div>
      ) : (
        <>
          <div
            className="chat"
            aria-live="polite"
            lang={['ary', 'ar', 'fr', 'en'][i]}
            dir={i === 1 ? 'rtl' : 'ltr'}
          >
            {ids.map((k) => (
              <p key={k}>{part(k)}</p>
            ))}
          </div>
          <details>
            <summary>{t('delege.trace')}</summary>
            <p>{t('delege.traces').split(';')[scenario]}</p>
          </details>
        </>
      )}
    </div>
  )
}
function Clip({ air = false }: { air?: boolean }) {
  const { t } = useTranslation()
  return (
    <video
      controls
      playsInline
      preload="none"
      muted
      loop={!air}
      aria-label={t(air ? 'air.video' : 'orbit.video')}
      poster={assetUrl(air ? 'media/air.webp' : 'media/vessel.png')}
      src={assetUrl(air ? 'media/air.mp4' : 'media/vessel.mp4')}
    />
  )
}
function OrbitPreview() {
  const { t } = useTranslation()
  const [ready, setReady] = useState(false)
  const [node, setNode] = useState<HTMLDivElement | null>(null)
  useEffect(() => {
    if (!node || ready) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setReady(true)
      },
      { rootMargin: '180px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [node, ready])
  return (
    <div ref={setNode} className="preview">
      {ready && (
        <Suspense fallback={<p>{t('load')}</p>}>
          <Viewer />
        </Suspense>
      )}
    </div>
  )
}
function Feature() {
  const { t } = useTranslation()
  return (
    <section id="projects" className="wrap section">
      <h2>{t('projects')}</h2>
      {featured.map((id) => (
        <article key={id} id={id} className="feature">
          {id === 'orbit' ? <OrbitPreview /> : <Demo id={id} />}
          <div>
            <div className="label">{t(id + '.category')}</div>
            <h3>{projects[id].name}</h3>
            <small className="project-context">{t(id + '.context')}</small>
            <b>{t(id + '.tag')}</b>
            <p>{t(id + '.summary')}</p>
            <ul className="outcome">
              {t(id + '.focus')
                .split(';')
                .map((line) => (
                  <li key={line}>{line}</li>
                ))}
            </ul>
            <Tags items={projects[id].stack} />
            <Actions id={id} />
          </div>
        </article>
      ))}
      <a className="source" href="#more">
        {t('all')} ↓
      </a>
    </section>
  )
}
function Work() {
  const { t } = useTranslation()
  return (
    <>
      <section className="tint" id="experience">
        <div className="wrap section">
          <h2>{t('experience')}</h2>
          {experience.map(({ id, company, stack }) => (
            <article className="job" key={id} id={id}>
              <div>
                <h3>{company}</h3>
                <small>{t('jobs.' + id + '.date')}</small>
              </div>
              <div>
                <b>{t('jobs.' + id + '.role')}</b>
                <ul>
                  {t('jobs.' + id + '.body')
                    .split(';')
                    .map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                </ul>
                <Tags items={stack} />
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="wrap section" id="skills">
        <h2>{t('skills')}</h2>
        <div className="skills">
          {expertise.map(({ key, icon, refs }) => {
            const [title, body] = t('skill.' + key).split(';')
            return (
              <article key={key}>
                <h3>
                  <Icon name={icon} />
                  {title}
                </h3>
                <p>{body}</p>
                <Tags items={tools[key]} />
                <div className="refs">
                  {t('used')} →{' '}
                  {refs.map((ref) => (
                    <a key={ref} href={'#' + ref}>
                      {ref === 'mobiconnect'
                        ? 'Mobiconnect'
                        : projects[ref].name}
                    </a>
                  ))}
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </>
  )
}
function More() {
  const { t, i18n } = useTranslation()
  return (
    <section id="more" className="tint">
      <div className="wrap section">
        <h2>{t('more')}</h2>
        <div className="grid">
          {additional.map((id) => (
            <article id={id} key={id}>
              {id === 'air' ? (
                <Clip air />
              ) : id === 'waste' ? (
                <div className="mini bars">
                  <span>EfficientNet-B0 · F1</span>
                  <div>
                    TrashNet{' '}
                    <meter min="0" max="1" value=".95" aria-label="TrashNet" />{' '}
                    {Number(0.95).toLocaleString(i18n.language)}
                  </div>
                  <div>
                    RealWaste{' '}
                    <meter min="0" max="1" value=".54" aria-label="RealWaste" />{' '}
                    {Number(0.54).toLocaleString(i18n.language)}
                  </div>
                </div>
              ) : (
                <div className="mini">
                  {t(id + '.flow')
                    .split(';')
                    .map((stage, i) => (
                      <React.Fragment key={stage}>
                        {i > 0 && ' → '}
                        <span>{stage}</span>
                      </React.Fragment>
                    ))}
                </div>
              )}
              <div className="label">{t(id + '.category')}</div>
              <h3>{projects[id].name}</h3>
              <small className="project-context">{t(id + '.context')}</small>
              <p>{t(id + '.summary')}</p>
              <p className="metric">{t(id + '.metric')}</p>
              <Tags items={projects[id].stack} />
              {id === 'applyr' ? (
                <details>
                  <summary className="btn primary">{t('audit')}</summary>
                  <p>{t('applyr.result')}</p>
                </details>
              ) : (
                <Actions id={id} />
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
function About() {
  const { t } = useTranslation()
  return (
    <>
      <section className="wrap section" id="about">
        <div className="grid">
          <div>
            <h2>{t('education')}</h2>
            {education.map((id) => (
              <div className="degree" key={id}>
                <b>{t('degree.' + id)}</b>
                <p>{t('school.' + id)}</p>
                {id === 'engineering' && <strong>{t('graduation')}</strong>}
              </div>
            ))}
          </div>
          <div>
            <h2>{t('languages')}</h2>
            {t('levels')
              .split(';')
              .map((v) => (
                <p key={v}>{v}</p>
              ))}
            <h3>{t('about')}</h3>
            <p>{t('bio')}</p>
            <p>{t('bio2')}</p>
          </div>
        </div>
      </section>
      <section className="wrap section articles">
        <h2>{t('notes')}</h2>
        {(['orbit', 'waste', 'socra'] as const).map((id, i) => (
          <details key={id}>
            <summary>
              {t('note' + (i + 1))}
              <small>
                {projects[id].name} ·{' '}
                {t('reading', {
                  count: Math.ceil(
                    [
                      t(id + '.architecture'),
                      t(id + '.result'),
                      t(id + '.limit'),
                    ]
                      .join(' ')
                      .split(/\s+/).length / 200,
                  ),
                })}
              </small>
            </summary>
            <Flow value={t(id + '.architecture')} />
            <p>{t(id + '.result')}</p>
            {id === 'orbit' && <p>{t('orbit.archive')}</p>}
            {id === 'waste' && <p>{t('waste.adaptation')}</p>}
            <p>{t(id + '.limit')}</p>
            <a className="source" href={route(id) + '/results'}>
              {t('study')} →
            </a>
          </details>
        ))}
      </section>
    </>
  )
}

function Flow({ value }: { value: string }) {
  return (
    <ol className="flow">
      {value.split(';').map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ol>
  )
}
function Evidence({ id }: { id: 'food' | 'waste' }) {
  const { t, i18n } = useTranslation()
  const waste = id === 'waste'
  const rows = waste
    ? ([
        ['WasteCNN', 0.71, 0.23],
        ['MobileNetV3 Small', 0.92, 0.51],
        ['MobileNetV3 Large', 0.94, 0.56],
        ['EfficientNet-B0', 0.95, 0.54],
      ] as const)
    : ([
        ['Casablanca', 6772, 1001411.5],
        ['Rabat', 3533, 542624],
      ] as const)
  return (
    <table>
      <caption>{t(id + '.table')}</caption>
      <thead>
        <tr>
          {(waste
            ? [t('waste.model'), 'TrashNet', 'RealWaste']
            : t('food.head').split(';')
          ).map((v) => (
            <th key={v}>{v}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([label, ...numbers]) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            {numbers.map((n, i) => (
              <td key={i}>{n.toLocaleString(i18n.language)}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
function DelegeScreens() {
  const { t } = useTranslation()
  const [index, setIndex] = useState(0)
  const src = assetUrl(
    'media/' + ['agent', 'knowledge', 'shopify'][index] + '.png',
  )
  return (
    <div className="dashboard">
      <div className="switch">
        {t('delege.screens')
          .split(';')
          .map((label, i) => (
            <button
              key={label}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            >
              {label}
            </button>
          ))}
      </div>
      <a href={src} target="_blank" rel="noreferrer">
        <img src={src} alt={t('delege.alt').split(';')[index]} />
      </a>
    </div>
  )
}
function CaseStudy({ id }: { id: Study }) {
  const { t } = useTranslation()
  return (
    <article className="wrap case section">
      <a className="source" href={'#' + id}>
        ← {t('back')}
      </a>
      <div className="label">{t(id + '.category')}</div>
      <h1>{projects[id].name}</h1>
      <small className="project-context">{t(id + '.context')}</small>
      <b>{t(id + '.tag')}</b>
      <p>{t(id + '.summary')}</p>
      <Tags items={projects[id].stack} />
      <Actions id={id} inside />
      <h2>{t('contribution')}</h2>
      <p>{t(id + '.contribution')}</p>
      <h2 id="architecture">{t('architecture')}</h2>
      <Flow value={t(id + '.architecture')} />
      {id === 'food' && <Flow value={t('food.stream')} />}
      <h2>{t('decision')}</h2>
      <p>{t(id + '.decision')}</p>
      <h2 id="results">{t('result')}</h2>
      <p>{t(id + '.result')}</p>
      {id === 'orbit' && <p>{t('orbit.archive')}</p>}
      {id === 'waste' && <p>{t('waste.adaptation')}</p>}
      {(id === 'waste' || id === 'food') && <Evidence id={id} />}
      {id === 'orbit' && (
        <figure>
          <img src={assetUrl('media/mug.png')} alt={t('orbit.compare')} />
          <figcaption>{t('orbit.compare')}</figcaption>
        </figure>
      )}
      <h2>{t('limit')}</h2>
      <p>{t(id + '.limit')}</p>
      {(id === 'delege' || id === 'socra') && (
        <>
          <h2 id="demo">{t('example')}</h2>
          <Demo id={id} />
          {id === 'socra' && (
            <aside className="lesson">
              <b>{t('socra.reference')}</b>
              <code>@task(retries=2, retry_delay_seconds=10)</code>
              <p>{t('socra.check')}</p>
            </aside>
          )}
          {id === 'delege' && <DelegeScreens />}
          <details className="tour">
            <summary>{t('tour')}</summary>
            <video
              controls
              muted
              playsInline
              preload="none"
              aria-label={t(id + '.tour')}
              src={assetUrl('media/' + id + '.mp4')}
              poster={assetUrl(
                id === 'socra' ? socraScreens[0] : 'media/agent.png',
              )}
            />
            <p>{t(id + '.tour')}</p>
          </details>
        </>
      )}
      {id === 'orbit' && (
        <>
          <h2 id="viewer">{t('orbit.open')}</h2>
          <OrbitPreview />
          <h2>{t('orbit.experiment')}</h2>
          <div className="comparison">
            <figure>
              <img src={assetUrl('media/photo.webp')} alt={t('orbit.photo')} />
              <figcaption>{t('orbit.photo')}</figcaption>
            </figure>
            <Clip />
          </div>
        </>
      )}
      <a className="source end" href={'#' + id}>
        ← {t('back')}
      </a>
    </article>
  )
}
function App() {
  const { t } = useTranslation()
  const [hash, setHash] = useState(location.hash)
  const id = studyIds.find(
    (k) => hash === route(k) || hash.startsWith(route(k) + '/'),
  )
  useEffect(() => {
    const update = () => setHash(location.hash)
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  useEffect(() => {
    document.title = id
      ? projects[id].name + ' · ' + t('name') + ' ' + t('surname')
      : t('seo.title')
    const description = t(id ? id + '.summary' : 'seo.description')
    document
      .querySelector('meta[name=description]')
      ?.setAttribute('content', description)
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', description)
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute('content', document.title)
  }, [id, t])
  useEffect(() => {
    const target = id ? hash.split('/')[3] : hash.slice(1)
    const el =
      (target && document.getElementById(target)) ||
      document.getElementById('main')
    if (hash && el) {
      el.tabIndex = -1
      el.focus({ preventScroll: true })
      el.scrollIntoView()
    }
  }, [hash, id])
  return (
    <>
      <a className="skip" href={id ? route(id) + '/main' : '#main'}>
        {t('nav.skip')}
      </a>
      <Header />
      <main id="main">
        {id ? (
          <CaseStudy key={id} id={id} />
        ) : (
          <>
            <Hero />
            <Feature />
            <Work />
            <More />
            <About />
          </>
        )}
      </main>
      <footer id="contact">
        <div className="wrap section">
          <h2>{t('contact')}</h2>
          <p>{t('seek')}</p>
          <p>{t('location')}</p>
          <Social full />
          <div className="closing">
            <span>
              © {new Date().getFullYear()} {t('name')} {t('surname')}
            </span>
            <a href={id ? route(id) + '/main' : '#home'}>{t('backTop')} ↑</a>
          </div>
        </div>
      </footer>
    </>
  )
}
createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
