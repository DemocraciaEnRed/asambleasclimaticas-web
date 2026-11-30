/* eslint-disable @next/next/no-img-element */
import { CONSORTIUM, link, tint } from '@/lib/site'
import FooterNav from './FooterNav'
import Logo from './Logo'

// Una ilustración de la marca recortada en papel crema, teñida con una máscara CSS.
export function Cutout({ code, className = '' }) {
  return <span className={`cutout ${className}`} style={tint(code)} aria-hidden="true" />
}

// El llamado a la acción de la marca: mayúsculas espaciadas entre paréntesis, como el "(re)" del logo.
export function Paren({ href, children, light }) {
  return (
    <a className={`paren caps ${light ? 'is-light' : ''}`} href={href}>
      <span aria-hidden="true">(</span>{children}<span aria-hidden="true">)</span>
    </a>
  )
}

// Footer institucional: los logos y sitios del consorcio, como pide el brief.
export function Footer({ t }) {
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        <div className="foot-brand">
          <a href={link(t.lang)} aria-label={t.logoAlt}><Logo lang={t.lang} light tagline={t.tagline} /></a>
          <div>
            <p>{t.footer.text}</p>
            <p className="foot-license">{t.footer.license}</p>
          </div>
        </div>
        <FooterNav t={t} />
        <div className="foot-orgs">
          <h2 className="caps">{t.aboutPage.consortiumTitle}</h2>
          <ul>
            {CONSORTIUM.map((o) => (
              <li key={o.name}>
                {o.url
                  ? <a href={o.url} target="_blank" rel="noopener noreferrer"><img src={o.logo} alt={o.name} loading="lazy" /></a>
                  : <img src={o.logo} alt={o.name} loading="lazy" />}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}

export function ResourceList({ t, items, showAssembly, cities, compact }) {
  return (
    <ul className={`resources ${compact ? 'is-compact' : ''}`}>
      {items.map((r) => (
        <li key={r.url} style={tint(r.assembly)}>
          <a href={r.url} target="_blank" rel="noopener noreferrer">
            <span className="res-kind caps">{t.libraryPage.types[r.type]}</span>
            <span className="res-title">{r.title}</span>
            <span className="res-meta">
              {showAssembly && <b>{cities[r.assembly] || t.libraryPage.network}</b>}
              {r.source}, {r.lang.toUpperCase()}
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

// Banderas mínimas (simplificadas a propósito) para identificar el país de cada organización.
const FLAGS = {
  ar: <><rect width="30" height="20" fill="#74acdf" /><rect y="6.67" width="30" height="6.67" fill="#fff" /><circle cx="15" cy="10" r="2.2" fill="#f6b40e" /></>,
  br: <><rect width="30" height="20" fill="#009c3b" /><path d="M15 2.5 27 10 15 17.5 3 10Z" fill="#ffdf00" /><circle cx="15" cy="10" r="3.6" fill="#002776" /></>,
  co: <><rect width="30" height="20" fill="#ce1126" /><rect width="30" height="15" fill="#003893" /><rect width="30" height="10" fill="#fcd116" /></>,
  mx: <><rect width="30" height="20" fill="#fff" /><rect width="10" height="20" fill="#006847" /><rect x="20" width="10" height="20" fill="#ce1126" /><circle cx="15" cy="10" r="2.2" fill="#8c5a2b" /></>,
}

export function Flag({ code }) {
  return <svg className="flag" viewBox="0 0 30 20" aria-hidden="true">{FLAGS[code]}</svg>
}
