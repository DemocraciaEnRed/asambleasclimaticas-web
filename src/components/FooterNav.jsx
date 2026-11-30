'use client'
import { usePathname } from 'next/navigation'
import { PAGES, link } from '@/lib/site'

// Menú del footer: marca la sección actual entre paréntesis, igual que el header.
export default function FooterNav({ t }) {
  const rest = (usePathname() || `/${t.lang}/`).split('/').slice(2).join('/')
  const items = [['home', ''], ...PAGES]
  return (
    <nav className="foot-nav" aria-label={t.menu}>
      {items.map(([key, path]) => {
        const current = path ? rest.startsWith(path) : rest === ''
        return <a key={key} href={link(t.lang, path)} aria-current={current ? 'page' : undefined}>{t.nav[key]}</a>
      })}
      <a href={t.pacto.url} target="_blank" rel="noopener noreferrer">{t.pacto.title}</a>
    </nav>
  )
}
