import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'

import { useTranslation } from 'react-i18next'
import './i18n'
import './index.css'
import { assetUrl } from './lib/assetUrl'
import { expertise } from './content/expertise'
import { experience, education } from './content/experience'
import { projects } from './content/projects'
import { socials } from './content/socials'
import { sendMessage, inboxReady } from './lib/formspree'
import { guestbookReady, GiscusWidget } from './components/GiscusWidget'

import '@fontsource/poppins/latin-400.css'
import '@fontsource/poppins/latin-500.css'
import '@fontsource/poppins/latin-600.css'
import '@fontsource/poppins/latin-700.css'

const paths = {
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
function App() {
  const { t, i18n } = useTranslation()
  const [language, setLanguage] = useState<'en' | 'fr'>(
    i18n.language === 'fr' ? 'fr' : 'en',
  )
  const [dark, setDark] = useState(
    () => localStorage.getItem('theme') === 'dark',
  )
  const [inboxStatus, setInboxStatus] = useState<
    'idle' | 'sending' | 'success' | 'error'
  >('idle')
  useEffect(() => {
    const theme = dark ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', dark ? '#111827' : '#f7f8fa')
    localStorage.setItem('theme', theme)
  }, [dark])
  const changeLanguage = (next: 'en' | 'fr') => {
    void i18n.changeLanguage(next)
    localStorage.setItem('lang', next)
    document.documentElement.lang = next
    setLanguage(next)
  }

  const submitInbox = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    setInboxStatus('sending')
    const result = await sendMessage(new FormData(event.currentTarget))
    setInboxStatus(result ? 'success' : 'error')
    if (result) form.reset()
  }

  const email = 'mailto:' + t('meta.email')
  return (
    <>
      <a className="skip" href="#main">
        {t('a11y.skip')}
      </a>
      <header>
        <button
          aria-label={t('language.label')}
          onClick={() => changeLanguage(language === 'en' ? 'fr' : 'en')}
        >
          {language === 'en' ? 'FR' : 'EN'}
        </button>
        <button
          aria-label={t('theme')}
          aria-pressed={dark}
          onClick={() => setDark(!dark)}
        >
          <Icon name={dark ? 'sun' : 'moon'} />
        </button>
      </header>
      <main id="main">
        <section id="home">
          <div className="wrap hero">
            <div>
              <h1>
                {t('hero.first')} <span>{t('hero.last')}</span>
              </h1>
              <p className="role">{t('hero.role')}</p>
              <p>{t('hero.intro')}</p>
              <div className="actions">
                <a className="button primary" href="#contact">
                  <Icon name="mail" />
                  {t('hero.talk')}
                </a>
                <a className="button" download href={assetUrl(`cv/cv-${language}.pdf`)}>
                  <Icon name="file" />
                  {t('hero.cv')}
                </a>
              </div>
              <div className="socials">
                {socials.map((s) => (
                  <a key={s.label} href={s.url} aria-label={s.label}>
                    <Icon name={s.label} />
                  </a>
                ))}
              </div>
            </div>
            <div className="portrait">
              <img
                src={assetUrl('images/portrait.jpeg')}
                alt={t('about.photoAlt')}
              />
              <span aria-hidden="true">👋</span>
            </div>
          </div>
        </section>
        <section id="about">
          <div className="narrow">
            <h2>{t('about.title')}</h2>
            <p>{t('about.p1')}</p>
            <p>{t('about.p2')}</p>
            <p>
              {t('about.location')} · {t('about.languages')}
            </p>
          </div>
        </section>
        <section id="expertise">
          <h2>{t('expertise.title')}</h2>
          <p>{t('expertise.intro')}</p>
          <div className="wrap skills">
            {expertise.map(({ key, tools }) => (
              <article key={key}>
                <h3>{t(`expertise.items.${key}.title`)}</h3>
                <p>{t(`expertise.items.${key}.description`)}</p>
                <ul>
                  {tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
        <section id="experience">
          <h2>{t('experience.title')}</h2>
          <p>{t('experience.intro')}</p>
          <div className="narrow jobs">
            {experience.map(({ key, stack }) => {
              const base = 'experience.items.' + key
              return (
                <article key={key}>
                  <h3>{t(base + '.title')}</h3>
                  <strong>{t(base + '.company')}</strong>
                  <small>
                    <Icon name="calendar" />
                    {t(base + '.dates')}
                  </small>
                  <ul>
                    <li>{t(base + '.description')}</li>
                  </ul>
                  <Tags items={stack} />
                </article>
              )
            })}
            <details>
              <summary>{t('experience.education')}</summary>
              {education.map(({ key }) => {
                const base = 'experience.educationItems.' + key
                return (
                  <div key={key}>
                    <h3>{t(base + '.title')}</h3>
                    {t(base + '.school')} · {t(base + '.dates')}
                  </div>
                )
              })}
            </details>
          </div>
        </section>
        <section id="projects">
          <h2>{t('projects.title')}</h2>
          <p>{t('projects.intro')}</p>
          <div className="wrap projects">
            {projects.map((project) => {
              const base = 'projects.items.' + project.key
              return (
                <article key={project.key}>
                  <img
                    loading="lazy"
                    src={assetUrl(project.image)}
                    alt={t(base + '.' + project.imageAltKey)}
                  />
                  <h3>{t(base + '.title')}</h3>
                  <p>{t(base + '.description')}</p>
                  <Tags items={project.stack} />
                  <div className="actions">
                    {project.live && (
                      <a className="button primary" href={project.live}>
                        <Icon name="external" />
                        {t('projects.live')}
                      </a>
                    )}
                    <a
                      className={project.live ? 'button' : 'button primary'}
                      href={project.github ?? assetUrl(project.image)}
                    >
                      <Icon name={project.github ? 'GitHub' : 'external'} />
                      {t(
                        project.github ? 'projects.source' : 'projects.preview',
                      )}
                    </a>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
        <section id="contact">
          <h2>{t('contact.title')}</h2>
          <p>{t('contact.subtitle')}</p>
          <div className="contacts">
            <article>
              <Icon name="mail" />
              <h3>{t('contact.emailMe')}</h3>
              <a className="button primary" href={email}>
                {t('meta.email')}
              </a>
            </article>
            <article>
              <Icon name="LinkedIn" />
              <h3>{socials[1].label}</h3>
              <a className="button" href={socials[1].url}>
                {t('contact.connect')}
              </a>
            </article>
            {inboxReady && (
              <details>
                <summary>{t('contact.directInbox')}</summary>
                <form
                  id="panel-inbox"
                  className="contact-form"
                  onSubmit={submitInbox}
                >
                  <label>
                    {t('contact.name')} *
                    <input
                      name="name"
                      required
                      maxLength={100}
                      autoComplete="name"
                      placeholder={t('contact.namePlaceholder')}
                    />
                  </label>
                  <label>
                    {t('contact.email')} *
                    <input
                      type="email"
                      name="email"
                      required
                      autoComplete="email"
                    />
                  </label>
                  <label>
                    {t('contact.message')} *
                    <textarea
                      name="message"
                      required
                      rows={4}
                      placeholder={t('contact.messagePlaceholder')}
                    />
                  </label>
                  <button
                    className="button button-dark submit-button"
                    disabled={!inboxReady || inboxStatus === 'sending'}
                  >
                    {inboxStatus === 'sending'
                      ? t('contact.sending')
                      : `↗ ${t('contact.send')}`}
                  </button>
                  {!inboxReady && (
                    <p className="form-error">
                      {t('contact.inboxOffline')}{' '}
                      <a href={`mailto:${t('meta.email')}`}>
                        {t('contact.emailMe')}
                      </a>
                    </p>
                  )}
                  {inboxStatus === 'success' && (
                    <p role="status" className="form-success">
                      {t('contact.sendSuccess')}
                    </p>
                  )}
                  {inboxStatus === 'error' && (
                    <p role="alert" className="form-error">
                      {t('contact.sendError')}
                    </p>
                  )}
                </form>
              </details>
            )}
            {guestbookReady && (
              <details>
                <summary>{t('contact.guestbook')}</summary>
                <GiscusWidget language={language} dark={dark} />
              </details>
            )}
          </div>
        </section>
      </main>
      <footer>
        <nav aria-label={t('nav.label')}>
          {['about', 'expertise', 'experience', 'projects', 'contact'].map(
            (id) => (
              <a key={id} href={'#' + id}>
                {t('nav.' + id)}
              </a>
            ),
          )}
          <a href="#home" aria-label={t('a11y.backToTop')}>
            ↑
          </a>
        </nav>
      </footer>
    </>
  )
}
createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
