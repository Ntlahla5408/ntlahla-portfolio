const projects = [
  {
    number: "01",
    name: "GrubnBite",
    type: "Food delivery platform",
    status: "In development",
    description:
      "A multi-role food delivery platform connecting customers, restaurants and drivers through a shared application experience.",
    contribution:
      "Developer and technical team coordinator, contributing to API functionality, database integration and third-party services.",
    technologies: ["C#", "ASP.NET Core", "React Native", "PostgreSQL", "Supabase"],
  },
  {
    number: "02",
    name: "DIBA Bookings",
    type: "Conference centre booking system",
    status: "In development",
    description:
      "A booking management system designed to support reservation requests, approval workflows and booking history.",
    contribution:
      "Full-stack development across the React interface, .NET API and relational database.",
    technologies: ["React", "Bootstrap", "C#", "ASP.NET Core", "SQL Server"],
  },
  {
    number: "03",
    name: "Municipal Service Delivery Platform",
    type: "Digital accountability concept",
    status: "Concept and research",
    description:
      "A proposed platform for recording resident service reports, tracking municipal commitments and communicating progress.",
    contribution:
      "Contributed to the concept, research, reporting workflows and product direction.",
    technologies: ["Product research", "Systems analysis", "Prototyping"],
  },
];

const skillGroups = [
  {
    title: "Development",
    skills: ["C#", "Java", "JavaScript", "Python", "SQL", "React", "React Native"],
  },
  {
    title: "Platforms & frameworks",
    skills: ["ASP.NET Core Web API", "Entity Framework Core", "Expo", "Bootstrap"],
  },
  {
    title: "Data & tools",
    skills: ["PostgreSQL", "Supabase", "Microsoft SQL Server", "Git", "GitHub", "ClickUp"],
  },
];

function Arrow() {
  return <span aria-hidden="true" className="arrow">↗</span>;
}

function App() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Ntlahla Nongciki, home">
          <span className="wordmark-mark">NN</span>
          <span className="wordmark-name">Ntlahla Nongciki</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#work">Selected work</a>
          <a href="#background">Background</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-link" href="mailto:ntlahlanongcicki@gmail.com">
          Get in touch <Arrow />
        </a>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> Technology professional · Gqeberha, South Africa</p>
            <h1>Thoughtful technology.<br /><em>Practical outcomes.</em></h1>
            <p className="hero-intro">
              I’m Ntlahla Nongciki, a technology professional with a background
              in information technology and a practical interest in building
              useful digital solutions.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Explore my work <Arrow /></a>
              <a className="text-link" href="#about">A little about me <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <aside className="hero-note" aria-label="Professional summary">
            <span className="note-index">A brief introduction</span>
            <div className="note-rule" />
            <p>
              Interested in the space where software, people and real-world
              problems meet.
            </p>
            <div className="note-bottom">
              <span>Information technology</span>
              <span>01 / 04</span>
            </div>
          </aside>
          <div className="hero-foot">
            <span>Independent portfolio</span>
            <span>Software · Systems · Innovation</span>
            <a href="#about">Scroll to discover ↓</a>
          </div>
        </section>

        <section className="intro-section section-wrap" id="about">
          <div className="section-label"><span>01</span> / About</div>
          <div className="intro-content">
            <p className="section-kicker">A broad view of technology</p>
            <h2>Curious by nature.<br /><em>Grounded in practice.</em></h2>
            <div className="intro-columns">
              <p>
                My foundation is a Bachelor of Information Technology from
                Nelson Mandela University. Through academic work and ongoing
                software projects, I have explored application development,
                databases, systems analysis and the practical decisions that
                shape digital products.
              </p>
              <p>
                I enjoy learning how different parts of a system fit together:
                understanding a problem, shaping a solution, developing the
                software and improving it through testing and feedback. I am
                especially interested in technology that is useful, considered
                and accessible.
              </p>
            </div>
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <div className="section-label"><span>02</span> / Selected work</div>
                <h2>Projects in <em>practice.</em></h2>
              </div>
              <p>A selection of work across application development, systems and digital problem-solving.</p>
            </div>
            <div className="project-list">
              {projects.map((project) => (
                <article className="project-row" key={project.number}>
                  <div className="project-number">{project.number}</div>
                  <div className="project-main">
                    <div className="project-meta"><span>{project.type}</span><span className="status">{project.status}</span></div>
                    <h3>{project.name}</h3>
                    <p className="project-description">{project.description}</p>
                    <p className="project-contribution"><strong>My contribution</strong> — {project.contribution}</p>
                    <div className="tag-list">
                      {project.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}
                    </div>
                  </div>
                  <span className="project-arrow" aria-hidden="true">↗</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="skills-section section-wrap">
          <div className="section-label"><span>03</span> / Technical capabilities</div>
          <div className="skills-layout">
            <div>
              <h2>Tools for making<br /><em>ideas useful.</em></h2>
              <p className="skills-lead">A working toolkit developed through academic study, independent learning and project work.</p>
            </div>
            <div className="skill-groups">
              {skillGroups.map((group) => (
                <div className="skill-group" key={group.title}>
                  <h3>{group.title}</h3>
                  <div className="skill-items">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="background-section" id="background">
          <div className="section-wrap background-grid">
            <div>
              <div className="section-label"><span>04</span> / Education &amp; development</div>
              <h2>A foundation<br />for <em>what’s next.</em></h2>
            </div>
            <div className="education-entry">
              <span className="entry-date">2024 — 2026</span>
              <div>
                <h3>Bachelor of Information Technology</h3>
                <p className="entry-institution">Nelson Mandela University</p>
                <p>Completed qualification, with an academic average of 77.26% across 27 modules and 17 distinctions.</p>
                <div className="academic-highlights">
                  <span><strong>95%</strong> Communication Network Fundamentals</span>
                  <span><strong>92%</strong> Programming Fundamentals 1B</span>
                  <span><strong>91%</strong> IT Management and Governance</span>
                </div>
              </div>
            </div>
            <div className="development-entry">
              <span className="entry-date">Beyond the classroom</span>
              <div>
                <h3>Learning, collaboration &amp; innovation</h3>
                <p>Selected experiences include the ProFuture ICT Incubation Programme, Digital Ubuntu Cybersecurity and AI Youth Summer School, and the NMU School of IT student podcast.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="section-label"><span>05</span> / Contact</div>
          <div className="contact-content">
            <p className="section-kicker">Open to meaningful opportunities</p>
            <h2>Let’s make something<br /><em>worthwhile.</em></h2>
            <p className="contact-copy">For professional opportunities, project conversations or simply to connect, I’d be glad to hear from you.</p>
            <a className="button button-dark" href="mailto:ntlahlanongcicki@gmail.com">Send an email <Arrow /></a>
            <div className="social-links">
              <a href="https://www.linkedin.com/in/ntlahla-nongciki/" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
              <a href="https://github.com/Ntlahla5408" target="_blank" rel="noreferrer">GitHub <Arrow /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-name" href="#home">Ntlahla Nongciki</a>
        <span>Technology professional · Gqeberha, South Africa</span>
        <span>© {new Date().getFullYear()} · Thoughtfully made.</span>
      </footer>
    </div>
  );
}

export default App;