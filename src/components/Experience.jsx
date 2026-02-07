export default function Experience({ data }) {
  const { experience } = data
  if (!experience?.length) return null
  return (
    <section id="experience" className="experience">
      <div className="section-inner">
        <h2>Work Experience</h2>
        {experience.map((job, i) => (
        <article key={i} className="experience__job">
          <div className="experience__header">
            <h3>{job.role}</h3>
            <p className="experience__company">{job.company}</p>
            <p className="experience__period">{job.period}</p>
          </div>
          {job.bullets?.length > 0 && (
            <ul className="experience__bullets">
              {job.bullets.map((b, j) => (
                <li key={j}>{b}</li>
              ))}
            </ul>
          )}
          {job.achievements?.length > 0 && (
            <div className="experience__achievements">
              <strong>Key Achievements:</strong>
              <ul>
                {job.achievements.map((a, j) => (
                  <li key={j}>{a}</li>
                ))}
              </ul>
            </div>
          )}
        </article>
      ))}
      </div>
    </section>
  )
}
