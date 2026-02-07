export default function Hero({ data }) {
  const { name, title, email, phone, profileImage, links } = data
  return (
    <section id="hero" className="hero">
      {profileImage && (
        <img
          src={profileImage}
          alt={`${name} profile`}
          className="hero__photo"
          width={160}
          height={160}
        />
      )}
      <h1 className="hero__name">{name}</h1>
      <p className="hero__title">{title}</p>
      <div className="hero__contact">
        <a href={`mailto:${email}`}>{email}</a>
        <span className="hero__separator">|</span>
        <a href={`tel:${phone}`}>{phone}</a>
      </div>
      {(links?.linkedin || links?.github) && (
        <div className="hero__links">
          {links.linkedin && (
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              LinkedIn
            </a>
          )}
          {links.github && (
            <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              GitHub
            </a>
          )}
        </div>
      )}
    </section>
  )
}
