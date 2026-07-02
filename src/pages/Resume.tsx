import {
  education,
  experience,
  internships,
  resumeProjects,
  skills,
  awards,
  type ResumeEntry,
} from '../data/resume'

function EntryBlock({ entry }: { entry: ResumeEntry }) {
  return (
    <div className="entry">
      <div className="entry-head">
        <div>
          <h3>{entry.title}</h3>
          <div className="entry-org">
            {entry.org}
            {entry.location ? ` · ${entry.location}` : ''}
          </div>
        </div>
        <span className="entry-dates">{entry.dates}</span>
      </div>
      {entry.bullets.length > 0 && (
        <ul>
          {entry.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      )}
      {entry.highlights && entry.highlights.length > 0 && (
        <div className="tag-row">
          {entry.highlights.map((h) => (
            <span className="pill" key={h}>
              {h}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Resume() {
  return (
    <>
      <div className="page-head">
        <h1>Resume</h1>
        <p className="lede">
          A complete history of my experience — every role, project, and
          award in one place. Short on time? Grab the one-page PDF.
        </p>
        <div className="resume-actions">
          <a className="btn" href="/resume.pdf" download="Christopher_Chiu_Resume.pdf">
            Download PDF
          </a>
        </div>
      </div>

      <section className="resume-section">
        <h2>Technical Skills</h2>
        <dl className="skills-grid">
          {Object.entries(skills).map(([category, list]) => (
            <div key={category} style={{ display: 'contents' }}>
              <dt>{category}</dt>
              <dd>{list}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="resume-section">
        <h2>Education</h2>
        {education.map((e) => (
          <EntryBlock key={e.org} entry={e} />
        ))}
      </section>

      <section className="resume-section">
        <h2>Experience</h2>
        {experience.map((e) => (
          <EntryBlock key={`${e.org}-${e.dates}`} entry={e} />
        ))}
      </section>

      <section className="resume-section">
        <h2>Internships</h2>
        {internships.map((e) => (
          <EntryBlock key={`${e.org}-${e.dates}`} entry={e} />
        ))}
      </section>

      <section className="resume-section">
        <h2>Projects</h2>
        {resumeProjects.map((e) => (
          <EntryBlock key={e.title} entry={e} />
        ))}
      </section>

      <section className="resume-section">
        <h2>Awards</h2>
        {awards.map((a) => (
          <div className="entry" key={a.title}>
            <div className="entry-head">
              <h3>{a.title}</h3>
              <span className="entry-dates">{a.year}</span>
            </div>
            <ul>
              <li>{a.detail}</li>
            </ul>
          </div>
        ))}
      </section>
    </>
  )
}
