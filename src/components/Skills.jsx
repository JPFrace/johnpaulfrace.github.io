export default function Skills({ data }) {
  const { skills, tools } = data
  const skillGroups = skills ? Object.entries(skills) : []
  return (
    <section id="skills" className="skills">
      <div className="section-inner">
        <h2>Skills</h2>
        {skillGroups.length > 0 && (
        <div className="skills__groups">
          {skillGroups.map(([groupName, items]) => (
            <div key={groupName} className="skills__group">
              <h3>{groupName}</h3>
              <ul className="skills__tags">
                {items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
      {tools?.length > 0 && (
        <div className="skills__tools">
          <h3>Tools & Technologies</h3>
          {tools.map((group, i) => (
            <div key={i} className="skills__tool-group">
              <strong>{group.category}:</strong>{' '}
              {group.items.join(', ')}
            </div>
          ))}
        </div>
      )}
      </div>
    </section>
  )
}
