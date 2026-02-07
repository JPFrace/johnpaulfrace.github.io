export default function Projects({ data }) {
  const { projects } = data
  if (!projects?.length) return null
  return (
    <section id="projects" className="projects">
      <div className="section-inner">
        <h2>Projects</h2>
        <div className="projects__grid">
        {projects.map((proj, i) => (
          <article key={i} className="projects__card">
            <h3>{proj.name}</h3>
            <p className="projects__meta">
              {proj.type}
              {proj.methodology && ` · ${proj.methodology}`}
            </p>
            <p className="projects__description">{proj.description}</p>
            {proj.tech?.length > 0 && (
              <ul className="projects__tech">
                {proj.tech.map((t, j) => (
                  <li key={j}>{t}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
        </div>
      </div>
    </section>
  )
}
