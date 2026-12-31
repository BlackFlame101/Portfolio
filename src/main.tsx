import React, { lazy, Suspense, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { useTranslation } from 'react-i18next'
import './i18n'
import '@fontsource-variable/newsreader'
import '@fontsource-variable/geist'
import '@fontsource-variable/jetbrains-mono'
import './index.css'
import { assetUrl } from './lib/assetUrl'
import { expertise, tools, logos } from './content/expertise'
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

function CV({ compact = true }: { compact?: boolean }) {
  const { t, i18n } = useTranslation()
  return (
    <a
      className="btn cv"
      aria-label={t('cv')}
      download
      href={assetUrl('cv/cv-' + i18n.language + '.pdf')}
    >
      {t(compact ? 'cvShort' : 'cv')} <Icon name="down" />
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
      ?.setAttribute('content', dark ? '#191c1a' : '#faf9f6')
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
          {t('name')} {t('surname')}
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
          {['projects', 'skills', 'about', 'notes', 'contact'].map((k) => (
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
      {full ? <CopyEmail /> : <CV compact={false} />}
    </div>
  )
}
function Hero() {
  const { t } = useTranslation()
  return (
    <section id="home" className="hero wrap">
      <div>
        <h1>
          {t('name')} {t('surname')}
        </h1>
        <p className="lead">{t('role')}</p>
        <p>{t('intro')}</p>
        <p>{t('availability')}</p>
        <Social />
      </div>
      <img
        className="portrait"
        src={assetUrl('images/portrait.jpeg')}
        alt={t('photo')}
      />
    </section>
  )
}
function isStudy(id: Project): id is Study {
  return studyIds.some((study) => study === id)
}
function Actions({ id, inside = false }: { id: Project; inside?: boolean }) {
  const { t } = useTranslation()
  const p = projects[id]
  return (
    <div className="actions">
      {'live' in p && (inside || id !== 'waste') && (
        <a href={p.live}>
          {t(id === 'socra' ? 'socra.try' : id === 'waste' ? 'demo' : 'live')} ↗
        </a>
      )}
      {!inside && isStudy(id) && (
        <a href={route(id)}>
          {t(id === 'waste' || id === 'food' ? 'study' : id + '.action')} →
        </a>
      )}
      {'github' in p && <a href={p.github}>GitHub ↗</a>}
      {inside && id === 'waste' && (
        <a href={wasteEvidence}>{t('evidence')} ↗</a>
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
      {socra && i === socraScreens.length ? (
        <a
          className="site-preview"
          href={assetUrl('images/projects/socra.png')}
          target="_blank"
          rel="noreferrer"
        >
          <img
            src={assetUrl('images/projects/socra.png')}
            width="1692"
            height="941"
            alt={t('socra.homeAlt')}
          />
          {t('socra.zoom')} ↗
        </a>
      ) : socra ? (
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
        <article className="feature" id={id} key={id}>
          <div className="story">
            {id === 'applyr' && (
              <small className="applyr-status">{t('applyr.status')}</small>
            )}
            <h3>{projects[id].name}</h3>
            <p className="subtitle">{t(id + '.tag')}</p>
            <p>{t(id + '.story')}</p>
          </div>
          {id === 'orbit' ? (
            <OrbitPreview />
          ) : id === 'applyr' ? (
            <ApplyrFilm />
          ) : (
            <Demo id={id} />
          )}
          <div className="reflection">
            <p>{t(id + '.after')}</p>
            <Actions id={id} />
          </div>
        </article>
      ))}
    </section>
  )
}
function ApplyrFilm() {
  const { t } = useTranslation()
  return (
    <figure className="applyr-film">
      <video
        controls
        playsInline
        muted
        preload="none"
        poster={assetUrl('media/applyr/home.jpg')}
        src={assetUrl('media/applyr/applyr.mp4')}
        aria-label={t('applyr.video')}
      />
      <figcaption>
        <span>01:00</span>
        {t('applyr.video')}
      </figcaption>
    </figure>
  )
}
function ApplyrResults() {
  const { t } = useTranslation()
  return (
    <figure className="applyr-results">
      <figcaption>{t('applyr.measure')}</figcaption>
      {(['raw', 'rules', 'hybrid'] as const).map((key, i) => (
        <div key={key}>
          <span>{t('applyr.' + key)}</span>
          <strong>{i === 0 ? 6 : 9}/9</strong>
          <div aria-hidden="true">
            <i style={{ width: i === 0 ? '66.67%' : '100%' }} />
          </div>
        </div>
      ))}
    </figure>
  )
}
function More() {
  const { t } = useTranslation()
  return (
    <section id="more" className="wrap section">
      <h2>{t('more')}</h2>
      {additional.map((id) => {
        const title = (
          <>
            <b>{projects[id].name}</b>
            <span>{t(id + '.category')}</span>
          </>
        )
        return id === 'waste' || id === 'food' ? (
          <a key={id} id={id} href={route(id)} className="row">
            {title}
            <span aria-hidden="true">→</span>
          </a>
        ) : (
          <details id={id} key={id}>
            <summary className="row">{title}</summary>
            <p>{t(id + '.summary')}</p>
            {id === 'medicines' ? (
              <>
                <Tags items={projects[id].stack} />
                <Actions id={id} />
              </>
            ) : (
              <>
                <Clip air />
                <Actions id="air" />
              </>
            )}
          </details>
        )
      })}
    </section>
  )
}
function Skills() {
  const { t } = useTranslation()
  return (
    <section
      id="skills"
      className="wrap section"
      aria-labelledby="skills-title"
    >
      <h2 id="skills-title">{t('skills')}</h2>
      <div className="skill-list">
        {expertise.map(({ key, refs }) => (
          <article key={key}>
            <h3>{t('skill.' + key).split(';')[0]}</h3>
            <ul className="technologies">
              {tools[key].map((tool) => (
                <li key={tool}>
                  {logos[tool] && (
                    <svg aria-hidden="true">
                      <use href={assetUrl('skills.svg') + '#' + logos[tool]} />
                    </svg>
                  )}
                  {tool}
                </li>
              ))}
            </ul>
            <div>
              {refs.map((id) => (
                <a key={id} href={'#' + id}>
                  {id === 'mobiconnect' ? 'Mobiconnect' : projects[id].name} ↗
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
function Work() {
  const { t } = useTranslation()
  return (
    <section id="experience" className="wrap section">
      <h2>{t('experience')}</h2>
      {experience.map(({ id, company }) => (
        <details id={id} key={id}>
          <summary className="row">
            <b>{company}</b>
            <span>
              {t('jobs.' + id + '.role')}
              <small>{t('jobs.' + id + '.date')}</small>
              <span className="job-summary">
                {t('jobs.' + id + '.summary')}
              </span>
            </span>
          </summary>
          <ul>
            {t('jobs.' + id + '.body')
              .split(';')
              .map((line) => (
                <li key={line}>{line}</li>
              ))}
          </ul>
        </details>
      ))}
    </section>
  )
}
function About() {
  const { t } = useTranslation()
  return (
    <>
      <section id="about" className="wrap section">
        <h2>{t('about')}</h2>
        <div className="bio">
          <div>
            <p>{t('bio')}</p>
            <p>{t('bio2')}</p>
            <p>{t('location')}</p>
          </div>
          <aside>
            <h3>{t('education')}</h3>
            {education.map((id) => (
              <div className="degree" key={id}>
                <b>{t('degree.' + id)}</b>
                <small>{t('school.' + id)}</small>
                {id === 'engineering' && <small>{t('graduation')}</small>}
              </div>
            ))}
          </aside>
        </div>
        <div className="languages">
          <h3>{t('languages')}</h3>
          {t('levels')
            .split(';')
            .map((line) => (
              <span key={line}>{line}</span>
            ))}
        </div>
      </section>
      <section id="notes" className="wrap section">
        <h2>{t('notes')}</h2>
        {(['orbit', 'waste', 'socra'] as const).map((id, i) => (
          <details key={id}>
            <summary className="row">
              <b>{t('note' + (i + 1))}</b>
              <small>{projects[id].name}</small>
            </summary>
            <p>{t(id + '.insight')}</p>
            <p>{t(id + '.result')}</p>
            {id === 'orbit' && <p>{t('orbit.archive')}</p>}
            {id === 'waste' && <p>{t('waste.adaptation')}</p>}
            <a href={route(id) + '/results'}>{t('research')} →</a>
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
function ProjectScreens({ id }: { id: 'delege' | 'waste' | 'applyr' }) {
  const { t } = useTranslation()
  const [index, setIndex] = useState(0)
  const files =
    id === 'applyr'
      ? ['home', 'search', 'role', 'tracker']
      : id === 'waste'
        ? ['waste-home', 'waste-scanner', 'waste-result', 'waste-compare']
        : ['agent', 'knowledge', 'shopify']
  const src = assetUrl(
    id === 'applyr'
      ? 'media/applyr/' + files[index] + '.jpg'
      : 'media/' + files[index] + '.png',
  )
  return (
    <div className="dashboard">
      <div className="switch">
        {t(id + '.screens')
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
        <img src={src} alt={t(id + '.alt').split(';')[index]} />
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
      {id === 'applyr' && (
        <>
          <ApplyrFilm />
          <h2>{t('applyr.gallery')}</h2>
          <ProjectScreens id="applyr" />
        </>
      )}
      {id === 'waste' && <ProjectScreens id="waste" />}
      <h2>{t('contribution')}</h2>
      <p>{t(id + '.contribution')}</p>
      <h2 id="architecture">{t('architecture')}</h2>
      <Flow value={t(id + '.architecture')} />
      {id === 'food' && <Flow value={t('food.stream')} />}
      <h2>{t('decision')}</h2>
      <p>{t(id + '.decision')}</p>
      <h2 id="results">{t('result')}</h2>
      <p>{t(id + '.result')}</p>
      {id === 'applyr' && <ApplyrResults />}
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
          {id === 'delege' && <ProjectScreens id="delege" />}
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
      if (el instanceof HTMLDetailsElement) el.open = true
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
            <More />
            <Skills />
            <Work />
            <About />
          </>
        )}
      </main>
      <footer id="contact">
        <div className="wrap section">
          <h2>{t('contact')}</h2>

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
