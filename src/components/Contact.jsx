export default function Contact({ data }) {
  const { email, phone, links, additional } = data
  return (
    <section id="contact" className="contact">
      <div className="section-inner">
        <h2>Contact</h2>
        <div className="contact__info">
        <p>
          <a href={`mailto:${email}`}>{email}</a>
        </p>
        <p>
          <a href={`tel:${phone}`}>{phone}</a>
        </p>
        {(links?.linkedin || links?.github) && (
          <p className="contact__links">
            {links.linkedin && (
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            )}
            {links.github && (
              <a href={links.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            )}
          </p>
        )}
      </div>
      {additional?.length > 0 && (
        <div className="contact__additional">
          <h3>Availability</h3>
          <ul>
            {additional.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      )}
      </div>
    </section>
  )
}
