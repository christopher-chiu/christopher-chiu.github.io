import { projects } from '../data/projects'

export default function Projects() {
  return (
    <>
      <div className="page-head">
        <h1>Projects</h1>
        <p className="lede">
          Side projects, hackathon wins, and coursework I’m proud of.
        </p>
      </div>
      <div className="card-grid">
        {projects.map((p) => (
          <article className="project-card" key={p.title}>
            {p.image ? (
              <img className="thumb" src={p.image} alt={p.title} loading="lazy" />
            ) : (
              <div className="thumb-placeholder" aria-hidden>
                {p.title.charAt(0)}
              </div>
            )}
            <div className="project-body">
              <div className="project-head">
                <h3>
                  {p.link ? (
                    <a href={p.link.url} target="_blank" rel="noreferrer">
                      {p.title}
                    </a>
                  ) : (
                    p.title
                  )}
                </h3>
                <span className="card-date">{p.date}</span>
              </div>
              <p className="desc">
                {p.description}
                {p.team && p.team.length > 0 && (
                  <>
                    {' '}
                    <em>With {p.team.join(', ')}.</em>
                  </>
                )}
              </p>
              <div className="tag-row">
                {p.tags.map((t) => (
                  <span className="pill" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
