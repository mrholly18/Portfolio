import Image from "next/image";
import Navbar from "../components/Navbar";
import Reveal from "../components/Reveal";
import Projects from "../components/Projects";
import ContactCard from "../components/ContactCard";
import BackToTop from "../components/BackToTop";
import Icon from "../components/Icons";
import {
  profile,
  about,
  education,
  skills,
  projects,
  experience,
  certifications,
  achievements,
  objective,
  resumeHighlights,
  contact,
  navLinks,
} from "../data/content";

function SectionHeading({ number, label, title, lead }) {
  return (
    <div className="section-head">
      <p className="eyebrow">
        <span>{number}</span>
        {label}
      </p>
      <h2>{title}</h2>
      {lead && <p className="section-lead">{lead}</p>}
    </div>
  );
}

function Chips({ items, label }) {
  return (
    <ul className="chips" aria-label={label}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function Page() {
  const year = new Date().getFullYear();

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    email: profile.email,
    telephone: profile.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Taguig City",
      addressRegion: "Metro Manila",
      addressCountry: "PH",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: profile.school,
    },
    knowsAbout: [
      "Front-end development",
      "HTML",
      "CSS",
      "JavaScript",
      "React Native",
      "PostgreSQL",
      "Supabase",
      "Computer vision",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Navbar name={profile.shortName} initials={profile.initials} />

      <main id="main">
        {/* ---------------- HOME ---------------- */}
        <section id="home" className="hero">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-inner">
            <Reveal className="hero-copy">
              <p className="status-pill">
                <span className="status-dot" aria-hidden="true" />
                {profile.availability}
              </p>
              <p className="hero-kicker">Hello, I&apos;m</p>
              <h1>
                Allan McCarl
                <span className="text-gradient"> E. Cabase</span>
              </h1>
              <p className="hero-role">{profile.title}</p>
              <p className="hero-intro">{profile.intro}</p>
              <div className="btns">
                <a className="btn" href="#projects">
                  View my projects
                  <Icon name="arrow-right" size={18} />
                </a>
                <a className="btn btn-ghost" href={profile.resume} download>
                  <Icon name="download" size={18} />
                  Download my resume
                </a>
              </div>
              <ul className="hero-meta" aria-label="Quick information">
                <li>
                  <Icon name="map-pin" size={17} />
                  Taguig City
                </li>
                <li>
                  <Icon name="graduation-cap" size={17} />
                  Taguig City University
                </li>
                <li>
                  <Icon name="code" size={17} />
                  Front-end &amp; mobile
                </li>
              </ul>
            </Reveal>

            <Reveal className="hero-visual" delay={140}>
              <div className="portrait-wrap">
                <span className="portrait-halo" aria-hidden="true" />
                <div className="portrait-card">
                  <Image
                    src={profile.photo}
                    alt={`Portrait of ${profile.name}`}
                    width={640}
                    height={853}
                    priority
                    sizes="(max-width: 860px) 72vw, 340px"
                  />
                </div>
                <span className="floating-chip chip-top">
                  <span className="chip-dot" aria-hidden="true" />
                  BS Computer Science
                </span>
                <span className="floating-chip chip-bottom">
                  <Icon name="code" size={16} />
                  Front-End Developer
                </span>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------------- ABOUT ---------------- */}
        <section id="about" className="section">
          <Reveal>
            <SectionHeading
              number="01"
              label="About"
              title="A little about me"
              lead="A short introduction to who I am and what I do."
            />
          </Reveal>

          <div className="about-grid">
            <Reveal className="about-main">
              <div className="card">
                <h3>About me</h3>
                {about.introduction.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="card goal-card">
                <span className="card-icon" aria-hidden="true">
                  <Icon name="target" size={22} />
                </span>
                <div>
                  <h3>Career goal</h3>
                  <p>{about.goals}</p>
                </div>
              </div>
            </Reveal>

            <Reveal className="about-side" delay={120}>
              <div className="card facts-card">
                <h3>Quick facts</h3>
                <dl className="facts">
                  {about.facts.map((fact) => (
                    <div key={fact.label}>
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="card">
                <h3>Education</h3>
                {education.map((item) => (
                  <div className="edu-item" key={item.degree}>
                    <span className="edu-marker" aria-hidden="true">
                      <Icon name="graduation-cap" size={18} />
                    </span>
                    <div>
                      <strong>{item.degree}</strong>
                      <p>
                        {item.school}
                        <br />
                        <span className="muted">{item.place}</span>
                      </p>
                      <span className="period">{item.period}</span>
                      {item.note && <p className="edu-note">{item.note}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal className="card about-tags">
            <div className="tag-group">
              <h3>Interests</h3>
              <Chips items={about.interests} label="Interests" />
            </div>
            <div className="tag-group">
              <h3>Strengths</h3>
              <Chips items={about.strengths} label="Strengths" />
            </div>
          </Reveal>
        </section>

        {/* ---------------- SKILLS ---------------- */}
        <section id="skills" className="section">
          <Reveal>
            <SectionHeading
              number="02"
              label="Skills"
              title="What I work with"
              lead="The skills I use in my studies and projects."
            />
          </Reveal>

          <Reveal>
            <div className="skills-panel card">
              {skills.map((skill) => (
                <div className="skill-row" key={skill.group}>
                  <h3>
                    <span className="skill-icon" aria-hidden="true">
                      <Icon name={skill.icon} size={18} />
                    </span>
                    {skill.group}
                  </h3>
                  <Chips items={skill.items} label={`${skill.group} skills`} />
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* ---------------- PROJECTS ---------------- */}
        <section id="projects" className="section">
          <Reveal>
            <SectionHeading
              number="03"
              label="Projects"
              title="Academic work I'm proud of"
              lead="Three academic projects. Click a card to see details and screenshots."
            />
          </Reveal>

          <Projects projects={projects} />
        </section>

        {/* ---------------- RESUME ---------------- */}
        <section id="resume" className="section">
          <Reveal>
            <SectionHeading
              number="04"
              label="Resume"
              title="Qualifications at a glance"
              lead="A quick summary. Download the full one-page resume below."
            />
          </Reveal>

          <div className="resume-grid">
            <Reveal className="resume-main card">
              <div className="resume-block">
                <h3>Objective</h3>
                <p>{objective}</p>
              </div>

              <div className="resume-block">
                <h3>Education</h3>
                {education.map((item) => (
                  <div className="resume-edu" key={item.degree}>
                    <div>
                      <strong>{item.degree}</strong>
                      <p className="muted">
                        {item.school} · {item.place}
                      </p>
                    </div>
                    <span className="period">{item.period}</span>
                  </div>
                ))}
              </div>

              <div className="resume-block">
                <h3>Core skills</h3>
                <ul className="check-list">
                  {resumeHighlights.map((item) => (
                    <li key={item}>
                      <span aria-hidden="true">
                        <Icon name="check" size={13} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {experience.length > 0 && (
                <div className="resume-block">
                  <h3>Experience</h3>
                  {experience.map((item) => (
                    <div className="resume-edu" key={`${item.role}-${item.org}`}>
                      <div>
                        <strong>{item.role}</strong>
                        <p className="muted">{item.org}</p>
                        <ul className="check-list">
                          {item.details.map((detail) => (
                            <li key={detail}>{detail}</li>
                          ))}
                        </ul>
                      </div>
                      <span className="period">{item.period}</span>
                    </div>
                  ))}
                </div>
              )}

              {certifications.length > 0 && (
                <div className="resume-block">
                  <h3>Certifications</h3>
                  <ul className="check-list">
                    {certifications.map((item) => (
                      <li key={item.name}>
                        {item.name} — {item.issuer} ({item.year})
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {achievements.length > 0 && (
                <div className="resume-block">
                  <h3>Achievements</h3>
                  <ul className="check-list">
                    {achievements.map((item) => (
                      <li key={item.title}>
                        <strong>{item.title}</strong>: {item.detail}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Reveal>

            <Reveal className="resume-side" delay={120}>
              <div className="card download-card">
                <span className="file-badge" aria-hidden="true">
                  <Icon name="file-text" size={34} />
                </span>
                <div>
                  <p className="file-name">Allan-Cabase-Resume.pdf</p>
                  <p className="file-meta">One page · PDF</p>
                </div>
                <a className="btn" href={profile.resume} download>
                  <Icon name="download" size={18} />
                  Download Resume
                </a>
                <a
                  className="btn btn-ghost"
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="external" size={18} />
                  View in new tab
                </a>
                <p className="download-note">
                  Prefer a quick introduction first? Send me an email and I&apos;ll be glad to
                  connect.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------------- CONTACT ---------------- */}
        <ContactCard profile={profile} contact={contact} />
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="brand-mark" aria-hidden="true">
              {profile.initials}
            </span>
            <div>
              <strong>{profile.name}</strong>
              <p>{profile.title}</p>
            </div>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="footer-contact">
            <a href={`mailto:${profile.email}`}>
              <Icon name="mail" size={16} />
              {profile.email}
            </a>
            <a href={`tel:${profile.phone}`}>
              <Icon name="phone" size={16} />
              {profile.phone}
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p>Built with Next.js · Hosted on Vercel</p>
        </div>
      </footer>

      <BackToTop />
    </>
  );
}
