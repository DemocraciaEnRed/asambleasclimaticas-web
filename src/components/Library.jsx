'use client'
import { useState } from 'react'
import { ResourceList } from './bits'

const TYPES = ['report', 'press', 'video', 'social', 'gallery']
// Con pocos materiales los filtros sobran: la lista ya se recorre de un vistazo.
const FEW = 5

// Sin tildes ni mayúsculas, para que "asamblea" encuentre "Asambleá" y "politica" encuentre "política".
const fold = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

// Biblioteca completa (con `cities`: filtra por asamblea) o los materiales de una sola asamblea (`compact`).
export default function Library({ t, items, cities, compact }) {
  const [assembly, setAssembly] = useState('all')
  const [type, setType] = useState('all')
  const [query, setQuery] = useState('')
  const L = t.libraryPage
  const words = fold(query).split(/\s+/).filter(Boolean)

  const haystack = (r) => fold([r.title, r.source, L.types[r.type], cities?.[r.assembly] || ''].join(' '))
  const shown = items.filter((r) =>
    (assembly === 'all' || r.assembly === assembly) &&
    (type === 'all' || r.type === type) &&
    words.every((w) => haystack(r).includes(w)))

  const types = TYPES.filter((k) => items.some((r) => r.type === k))
  const controls = !compact || items.length > FEW

  const Group = ({ label, value, set, options }) => (
    <fieldset className="filter">
      <legend className="caps">{label}</legend>
      {[['all', L.all], ...options].map(([v, name]) => (
        <button key={v} type="button" aria-pressed={value === v} onClick={() => set(v)}>{name}</button>
      ))}
    </fieldset>
  )

  return (
    <>
      {controls && (
        <div className="filters">
          <label className="lib-search">
            <span className="caps">{L.search}</span>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={L.searchPlaceholder} />
          </label>
          {cities && <Group label={L.filterAssembly} value={assembly} set={setAssembly} options={[...Object.entries(cities), ['red', L.network]]} />}
          {types.length > 1 && <Group label={L.filterType} value={type} set={setType} options={types.map((k) => [k, L.types[k]])} />}
        </div>
      )}
      {controls && <p className="lib-count" aria-live="polite"><span className="num">({shown.length})</span> {L.count}</p>}
      {shown.length
        ? <ResourceList t={t} items={shown} showAssembly={!!cities} cities={cities} compact={compact} />
        : <p className="empty">{L.empty}</p>}
    </>
  )
}
