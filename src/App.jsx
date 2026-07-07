import { useEffect, useState } from "react";
import { cvData } from "./data";

function SectionHeading({ kicker, title }) {
  return (
    <div className="section-heading">
      <span className="section-kicker">{kicker}</span>
      <h2>{title}</h2>
    </div>
  );
}

function App() {
  const [language, setLanguage] = useState("id");
  const content = cvData[language];
  const publicBase = import.meta.env.BASE_URL;

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <div className="page-shell">
      <header className="hero" id="top">
        <nav className="topbar">
          <a className="brand" href="#top">
            FERDINAL
          </a>

          <div className="nav-links">
            {content.meta.nav.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </div>

          <div className="language-switcher" aria-label={content.meta.languageLabel}>
            <button
              type="button"
              className={language === "id" ? "active" : ""}
              onClick={() => setLanguage("id")}
            >
              ID
            </button>
            <button
              type="button"
              className={language === "en" ? "active" : ""}
              onClick={() => setLanguage("en")}
            >
              EN
            </button>
          </div>
        </nav>

        <div className="hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">{content.meta.heroEyebrow}</span>
            <h1>{content.meta.heroTitle}</h1>
            <p>{content.meta.heroDescription}</p>

            <div className="hero-actions">
              <a className="button button-primary" href="#pengalaman">
                {content.meta.primaryAction}
              </a>
              <a className="button button-secondary" href="#kontak">
                {content.meta.secondaryAction}
              </a>
              <a className="button button-secondary" href={`${publicBase}CV_Ferdinal_2026.pdf`}>
                {content.meta.downloadLabel}
              </a>
            </div>

            <div className="stats-grid">
              {content.meta.stats.map((stat) => (
                <article className="stat-card" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </article>
              ))}
            </div>
          </div>

          <aside className="hero-side">
            <div className="profile-visual panel">
              <img src={`${publicBase}profile-photo.jpeg`} alt={content.meta.profileAlt} />
              <div className="profile-caption">
                <span>Ferdinal</span>
                <strong>{content.meta.heroEyebrow}</strong>
              </div>
            </div>

            <div className="hero-card">
              <h3>{content.meta.summaryTitle}</h3>
              <ul className="summary-list">
                {content.meta.summaryItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </header>

      <main>
        <section className="section profile-section" id="profil">
          <SectionHeading kicker={content.profile.kicker} title={content.profile.title} />
          <div className="profile-layout">
            <article className="panel">
              {content.profile.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </article>

            <aside className="identity-card panel">
              <h3>{content.profile.identityTitle}</h3>
              <dl>
                {content.profile.identity.map(([label, value, href]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>
                      {href ? (
                        <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                          {value}
                        </a>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </section>

        <section className="section" id="pengalaman">
          <SectionHeading kicker={content.experience.kicker} title={content.experience.title} />
          <div className="timeline">
            {content.experience.items.map((item) => (
              <article className="timeline-item panel" key={`${item.company}-${item.date}`}>
                <span className="timeline-date">{item.date}</span>
                <h3>{item.company}</h3>
                <p className="role">{item.role}</p>
                <ul>
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="proyek">
          <SectionHeading kicker={content.projects.kicker} title={content.projects.title} />
          <div className="project-grid">
            {content.projects.items.map((project) => (
              <article
                className={`project-card panel${project.featured ? " featured" : ""}`}
                key={project.title}
              >
                <div className="project-head">
                  <span className="project-badge">{project.badge}</span>
                  <h3>{project.title}</h3>
                </div>
                <p>{project.description}</p>
                {project.bullets.length > 0 && (
                  <ul>
                    {project.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
                <p className="skills-line">Skills: {project.skills}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section competencies-section" id="kompetensi">
          <SectionHeading kicker={content.skills.kicker} title={content.skills.title} />
          <div className="competencies-grid">
            <article className="panel">
              <h3>{content.skills.technicalTitle}</h3>
              <div className="chip-group">
                {content.skills.technical.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
            <article className="panel">
              <h3>{content.skills.leadershipTitle}</h3>
              <div className="chip-group">
                {content.skills.leadership.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section className="section education-section" id="pendidikan">
          <SectionHeading kicker={content.education.kicker} title={content.education.title} />
          <div className="education-grid">
            {content.education.items.map((item) => (
              <article className="panel" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="section footer-section" id="kontak">
        <div>
          <span className="section-kicker">{content.meta.nav[5][1]}</span>
          <h2>{content.meta.footerTitle}</h2>
        </div>
        <div className="footer-actions">
          <a className="button button-primary" href="mailto:dinaldese@gmail.com">
            {content.meta.footerEmail}
          </a>
          <a
            className="button button-secondary footer-secondary"
            href="https://linkedin.com/in/ferdinal-740a9225b"
            target="_blank"
            rel="noreferrer"
          >
            {content.meta.footerLinkedIn}
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
