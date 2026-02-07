export default function About({ data }) {
  const { summary, keyStrengths } = data
  return (
    <section id="about" className="about">
      <div className="section-inner">
        <h2>About</h2>
        <p className="about__summary">{summary}</p>
        {keyStrengths?.length > 0 && (
          <div className="about__strengths">
            <h3>Key Strengths</h3>
            <ul>
              {keyStrengths.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}
