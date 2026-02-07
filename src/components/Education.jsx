export default function Education({ data }) {
  const { education } = data
  if (!education?.length) return null
  return (
    <section id="education" className="education">
      <div className="section-inner">
        <h2>Education</h2>
        {education.map((edu, i) => (
        <article key={i} className="education__item">
          <h3>{edu.degree}</h3>
          <p className="education__school">{edu.school}</p>
          <p className="education__period">{edu.period}</p>
        </article>
      ))}
      </div>
    </section>
  )
}
