'use client'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { LANGS, LANG_NAMES, PAGES, link } from '@/lib/site'
import Logo from './Logo'

export default function Header({ t }) {
  const pathname = usePathname() || `/${t.lang}/`
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  // Misma página, otro idioma: /es/asambleas/br/ -> /pt/asambleas/br/
  const rest = pathname.split('/').slice(2).join('/')
  const onHero = rest === ''
  const current = (path) => rest.startsWith(path)

  // Sobre el key visual de la home el header se funde con la foto; al hacer scroll pasa a ser papel sólido.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const clear = onHero && !scrolled && !open
  return (
    <header className={`top ${clear ? 'is-clear' : ''} ${open ? 'is-open' : ''}`}>
      <a className="skip" href="#contenido">{t.skip}</a>
      <a href={link(t.lang)} className="top-logo" aria-label={`${t.logoAlt}, ${t.nav.home}`}>
        <Logo lang={t.lang} light={clear} tagline={t.tagline} />
      </a>
      <button className="top-toggle caps" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? t.close : t.menu}
      </button>
      <nav id="menu" className="top-nav" aria-label={t.menu}>
        {PAGES.map(([key, path]) => (
          <a key={key} href={link(t.lang, path)} aria-current={current(path) ? 'page' : undefined} onClick={() => setOpen(false)}>
            {t.nav[key]}
          </a>
        ))}
        {/* Ambos idiomas a la vista: el actual entre paréntesis, como en el menú; el otro es un enlace. */}
        <div className="top-lang caps" role="group" aria-label={t.other.group}>
          <svg className="top-lang-icon" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9.25" />
            <path d="M2.75 12h18.5M12 2.75c2.6 2.5 3.9 5.6 3.9 9.25s-1.3 6.75-3.9 9.25c-2.6-2.5-3.9-5.6-3.9-9.25S9.4 5.25 12 2.75Z" />
          </svg>
          {LANGS.map((l) => {
            const [code, name] = LANG_NAMES[l]
            return l === t.lang
              ? <span key={l} className="is-current" aria-current="true"><span className="sr">{name}</span><span aria-hidden="true">{code}</span></span>
              : (
                <a key={l} href={`/${l}/${rest}`} hrefLang={l} lang={l} title={`${t.other.read} ${name}`}>
                  <span className="sr">{t.other.read} {name}</span><span aria-hidden="true">{code}</span>
                </a>
              )
          })}
        </div>
      </nav>
    </header>
  )
}
