import TableauViz from '../components/TableauViz'
import { dataVizzes } from '../data/dataviz'

export default function DataViz() {
  return (
    <>
      <div className="page-head">
        <h1>Data Visualization</h1>
        <p className="lede">
          Data stories built in Tableau with friends — winners at the Data
          VizArt Challenge, a nationwide student competition for data
          visualization, storytelling, and analytics.
        </p>
      </div>
      {dataVizzes.map((viz) => (
        <section className="viz-entry" key={viz.title}>
          <div className="viz-head">
            <h2>{viz.title}</h2>
            <span className="pill award">🏆 {viz.award}</span>
          </div>
          <p>
            {viz.description}
            {viz.collaborators && (
              <>
                {' '}
                <em>With {viz.collaborators.join(', ')}.</em>
              </>
            )}{' '}
            <a href={viz.profileUrl} target="_blank" rel="noreferrer">
              Open on Tableau Public →
            </a>
          </p>
          <div className="viz-frame">
            <TableauViz url={viz.url} title={viz.title} />
          </div>
        </section>
      ))}
    </>
  )
}
