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

      {/* En qué está cada asamblea hoy. El detalle (qué pasó y su recorrido) vive en la página de cada una, para no repetirlo. */}
      <section className="wrap impact-list">
        <h2 className="impact-list-title">{P.detailTitle}</h2>
        <ul>
          {t.assemblies.map((a) => (
            <li key={a.code} className="impact" style={tint(a.code)}>
              <span className="impact-art" aria-hidden="true" />
              <div className="impact-name">
                <p className="caps">{a.country}</p>
                <h3><a href={link(lang, `asambleas/${a.code}/`)}>{a.city}</a></h3>
              </div>
              <p className="impact-status">{a.status}</p>
              <Paren href={link(lang, `asambleas/${a.code}/`)}>{t.labels.seeAssembly}</Paren>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
