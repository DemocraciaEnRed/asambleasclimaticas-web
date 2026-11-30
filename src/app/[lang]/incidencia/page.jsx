import { Paren, StageIcon } from '@/components/bits'
import { link, tint } from '@/lib/site'
import { getDictionary } from '../dictionaries'

export async function generateMetadata({ params: { lang } }) {
  const t = await getDictionary(lang)
  return { title: t.impactPage.title, description: t.impactPage.intro }
}

export default async function Impact({ params: { lang } }) {
  const t = await getDictionary(lang)
  const P = t.impactPage
  const word = { done: P.done, pending: P.pending, progress: P.inProgress }

  return (
    <>
      <section className="page-head wrap">
        <h1>{P.title}</h1>
        <p className="lead">{P.intro}</p>
      </section>

      {/* Cada fila es una etapa del camino de incidencia; el ícono indica si está cumplida, en curso o pendiente. */}
      <section className="wrap stages">
        <h2>{P.stagesTitle}</h2>
        <div className="table-scroll" tabIndex={0} role="region" aria-label={P.stagesTitle}>
          <table className="stage-table">
            <thead>
              <tr>
                <td />
                {t.assemblies.map((a) => (
                  <th key={a.code} scope="col" style={tint(a.code)}>
                    <a href={link(lang, `asambleas/${a.code}/`)}>{a.city}</a>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {P.stages.map((stage, s) => (
                <tr key={stage}>
                  <th scope="row">{stage}</th>
                  {t.assemblies.map((a) => (
                    <td key={a.code} style={tint(a.code)} className={`st st-${a.stages[s]}`}>
                      <StageIcon status={a.stages[s]} label={word[a.stages[s]]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="legend">
          <ul className="stage-legend" aria-label={P.stagesTitle}>
            <li><StageIcon status="done" label={P.done} /><span>{P.done}</span></li>
            <li><StageIcon status="progress" label={P.inProgress} /><span>{P.inProgress}</span></li>
            <li><StageIcon status="pending" label={P.pending} /><span>{P.pending}</span></li>
          </ul>
        </div>
      </section>

      {/* Detrás de cada fila de la tabla: en qué está cada asamblea, qué pasó y su recorrido. */}
      <section className="impact-list">
        <h2 className="wrap impact-list-title">{P.detailTitle}</h2>
        {t.assemblies.map((a) => (
          <article key={a.code} className="impact" style={tint(a.code)}>
            <div className="wrap impact-grid">
              <div className="impact-side">
                <span className="impact-art" aria-hidden="true" />
                <p className="caps">{a.country}</p>
                <h3><a href={link(lang, `asambleas/${a.code}/`)}>{a.city}</a></h3>
                <p className="impact-status">{a.status}</p>
              </div>
              <div className="impact-body">
                <p>{a.after}</p>
                <ol className="trail">
                  {a.milestones.map((m) => (
                    <li key={m.what}>
                      <span className="caps">{m.when}</span>
                      <span>{m.what}</span>
                    </li>
                  ))}
                </ol>
                <Paren href={link(lang, `asambleas/${a.code}/`)}>{t.labels.seeAssembly}</Paren>
              </div>
            </div>
          </article>
        ))}
      </section>
    </>
  )
}
