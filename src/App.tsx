// src/App.tsx
import { useState, useEffect } from 'react';

// --- Project Data (Your Real Work) ---
const projectsData = [
  {
    title: 'Magus Tech',
    description: 'A comprehensive management workspace with authentication, dashboard, and real-time data processing.',
    tags: ['TypeScript', 'React', 'Vite'],
    liveLink: 'https://magus-tech-pi.vercel.app',
    githubLink: 'https://github.com/nikwimerchi',
    icon: '💼',
    year: '2024'
  },
  {
    title: 'Child Welfare Portal',
    description: 'A centralized resource portal for child welfare workers, offering easy access to essential resources and knowledge.',
    tags: ['TypeScript', 'React'],
    liveLink: 'https://child-welfare-portal.vercel.app',
    githubLink: 'https://github.com/nikwimerchi',
    icon: '🛡️',
    year: '2024'
  },
  {
    title: 'Student Mental Health Predictor',
    description: 'An ML-powered Streamlit dashboard that predicts depression likelihood from a student profile and reviews validation metrics.',
    tags: ['Python', 'Streamlit', 'scikit-learn', 'Pandas'],
    liveLink: 'https://student-mental-health-predicator.streamlit.app/',
    githubLink: 'https://github.com/nikwimerchi/student-mental-health-predicator',
    icon: '🧠',
    year: '2025'
  },
  {
    title: 'Saver Images',
    description: 'A lightweight, modern web application for saving and managing images. Built with a focus on speed, responsive design, and a clean user experience.',
    tags: ['JavaScript'],
    liveLink: 'https://saver-images.vercel.app/',
    githubLink: 'https://github.com/nikwimerchi',
    icon: '💾',
    year: '2024'
  },
  {
    title: 'Amrarwanda',
    description: 'A JavaScript-based application focused on delivering a seamless user experience with modern web technologies.',
    tags: ['JavaScript'],
    liveLink: '',
    githubLink: 'https://github.com/nikwimerchi',
    icon: '📦',
    year: '2025'
  },
  {
    title: 'Air Pollution Monitoring',
    description: 'An air pollution monitoring tool that tracks and analyzes real-time air quality data.',
    tags: ['Python', 'Data Analysis'],
    liveLink: '',
    githubLink: 'https://github.com/nikwimerchi',
    icon: '🌍',
    year: '2024'
  }
];

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const subject = formData.get('subject') as string;
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const message = formData.get('message') as string;

    const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0A${message}`;
    window.location.href = `mailto:hello@magustech.com?subject=${encodeURIComponent(subject)}&body=${body}`;
  };

  return (
    <>
      <div className="aurora-bg" aria-hidden="true">
        <div className="aurora aurora-1"></div>
        <div className="aurora aurora-2"></div>
        <div className="aurora aurora-3"></div>
      </div>
      <div className="grain" aria-hidden="true"></div>

      {/* Navbar */}
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <a href="#home" className="logo">
            <div className="logo-mark">MT</div>
            <span className="logo-text">Magus Tech Ltd </span>
          </a>

          <nav className={`nav-links ${mobileOpen ? 'open' : ''}`}>
            <a href="#home" onClick={closeMobile}>Home</a>
            <a href="#about" onClick={closeMobile}>About</a>
            <a href="#projects" onClick={closeMobile}>Projects</a>
            <a href="#skills" onClick={closeMobile}>Skills</a>
            <a href="#experience" onClick={closeMobile}>Experience</a>
            <a href="#contact" className="nav-cta" onClick={closeMobile}>Get In Touch</a>
          </nav>

          <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            <span className={mobileOpen ? 'open' : ''}></span>
          </button>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="section hero">
        <div className="container">
          <div className="hero-badge">
            <span className="badge-dot"></span>
            Available for new projects
          </div>
          <h1 className="hero-title">
            We craft <span className="gradient-text">exceptional</span><br />
            digital experiences.
          </h1>
          <p className="hero-subtitle">
            Magus Tech Ltd — a passionate team of developers specializing in modern web technologies, cloud architecture, and scalable software solutions.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="cta-button primary">
              <span>View Our Work</span>
              <span className="btn-arrow">→</span>
            </a>
            <a href="#contact" className="cta-button secondary">Get In Touch</a>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-value">6+</span>
              <span className="stat-label">Total Projects</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <span className="stat-value">5+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <span className="stat-value">100%</span>
              <span className="stat-label">Client Satisfaction</span>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">01 — About</span>
            <h2>Who <span className="gradient-text">We Are</span></h2>
            <p className="lead">
              We are a passionate team of developers specializing in modern web technologies, cloud architecture, and scalable software solutions. Our mission is to turn complex ideas into elegant, functional code.
            </p>
          </div>

          <div className="about-grid">
            <div className="about-card">
              <div className="about-icon">🚀</div>
              <h3>Our Mission</h3>
              <p>To deliver high-quality, scalable software that drives measurable business growth.</p>
            </div>
            <div className="about-card">
              <div className="about-icon">💡</div>
              <h3>Our Vision</h3>
              <p>To be a leading tech partner for innovative companies worldwide.</p>
            </div>
            <div className="about-card">
              <div className="about-icon">🤝</div>
              <h3>Our Values</h3>
              <p>Integrity, continuous learning, and an obsession with user experience.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">02 — Work</span>
            <h2>Selected <span className="gradient-text">Projects</span></h2>
            <p className="lead">A curated selection of our recent builds, ranging from AI dashboards to full-stack portals.</p>
          </div>

          <div className="projects-grid">
            {projectsData.map((project, index) => (
              <div className="project-card" key={index}>
                <div className="project-top">
                  <div className="project-icon">{project.icon}</div>
                  <span className="project-year">{project.year}</span>
                </div>

                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="tech-tags">
                  {project.tags.map((tag, i) => (
                    <span className="tech-tag" key={i}>{tag}</span>
                  ))}
                </div>

                <div className="project-links">
                  {project.githubLink && (
                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="project-link">
                      GitHub <span>↗</span>
                    </a>
                  )}
                  {project.liveLink ? (
                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="project-link primary-link">
                      Live Demo <span>↗</span>
                    </a>
                  ) : (
                    <span className="project-link disabled-link" style={{ color: 'var(--text-dim)', cursor: 'not-allowed' }}>
                      Private Repo 🔒
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">03 — Stack</span>
            <h2>Technical <span className="gradient-text">Expertise</span></h2>
          </div>

          <div className="skills-grid">
            <div className="skill-category">
              <h3>Frontend</h3>
              <div className="skill-item">
                <div className="skill-name"><span>React / Next.js</span><span className="skill-pct">95%</span></div>
                <div className="skill-bar"><div className="skill-fill" style={{ width: '95%' }}></div></div>
              </div>
              <div className="skill-item">
                <div className="skill-name"><span>TypeScript</span><span className="skill-pct">90%</span></div>
                <div className="skill-bar"><div className="skill-fill" style={{ width: '90%' }}></div></div>
              </div>
              <div className="skill-item">
                <div className="skill-name"><span>CSS / Tailwind</span><span className="skill-pct">90%</span></div>
                <div className="skill-bar"><div className="skill-fill" style={{ width: '90%' }}></div></div>
              </div>
              <div className="skill-item">
                <div className="skill-name"><span>Vue / Nuxt</span><span className="skill-pct">75%</span></div>
                <div className="skill-bar"><div className="skill-fill" style={{ width: '75%' }}></div></div>
              </div>
            </div>
            <div className="skill-category">
              <h3>Backend, Data &amp; DevOps</h3>
              <div className="skill-item">
                <div className="skill-name"><span>Node.js / Python</span><span className="skill-pct">85%</span></div>
                <div className="skill-bar"><div className="skill-fill" style={{ width: '85%' }}></div></div>
              </div>
              <div className="skill-item">
                <div className="skill-name"><span>Streamlit / Jupyter</span><span className="skill-pct">80%</span></div>
                <div className="skill-bar"><div className="skill-fill" style={{ width: '80%' }}></div></div>
              </div>
              <div className="skill-item">
                <div className="skill-name"><span>PostgreSQL / MongoDB</span><span className="skill-pct">80%</span></div>
                <div className="skill-bar"><div className="skill-fill" style={{ width: '80%' }}></div></div>
              </div>
              <div className="skill-item">
                <div className="skill-name"><span>Docker / AWS / Vercel</span><span className="skill-pct">75%</span></div>
                <div className="skill-bar"><div className="skill-fill" style={{ width: '75%' }}></div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">04 — Journey</span>
            <h2>Work <span className="gradient-text">Experience</span></h2>
          </div>

          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-date">2021 — Present</div>
              <div className="timeline-content">
                <h3>Senior Developer</h3>
                <h4>Magus Tech Ltd</h4>
                <p>Lead the architecture and development of scalable web applications and data dashboards. Mentored junior developers and improved app performance across multiple projects.</p>
                <div className="tech-tags" style={{ marginTop: '12px' }}>
                  <span className="tech-tag">React</span>
                  <span className="tech-tag">TypeScript</span>
                  <span className="tech-tag">Python</span>
                </div>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-date">2019 — 2021</div>
              <div className="timeline-content">
                <h3>Junior Developer</h3>
                <h4>Web Solutions</h4>
                <p>Built responsive web applications using React and Node.js. Collaborated closely with designers to implement pixel-perfect UI from Figma specs.</p>
                <div className="tech-tags" style={{ marginTop: '12px' }}>
                  <span className="tech-tag">React</span>
                  <span className="tech-tag">Node.js</span>
                  <span className="tech-tag">MySQL</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">05 — Contact</span>
            <h2>Let's Build <span className="gradient-text">Together</span></h2>
            <p className="lead">We're currently available for freelance work and collaborations.</p>
          </div>

          <div className="contact-container">
            <div className="contact-info">
              <div className="info-card">
                <div className="info-icon">🏢</div>
                <div>
                  <span className="info-label">Company</span>
                  <p>Magus Tech Ltd</p>
                </div>
              </div>
              <div className="info-card">
                <div className="info-icon">📞</div>
                <div>
                  <span className="info-label">Phone</span>
                  <a href="tel:0788231234" className="info-link">0788231234</a>
                </div>
              </div>
              <div className="info-card">
                <div className="info-icon">✉️</div>
                <div>
                  <span className="info-label">Email</span>
                  <a href="mailto:hello@magustech.com" className="info-link">hello@magustech.com</a>
                </div>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input id="name" name="name" type="text" placeholder="John Doe" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" placeholder="john@example.com" required />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input id="subject" name="subject" type="text" placeholder="Project inquiry" required />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows={5} placeholder="Tell us about your project..." required></textarea>
              </div>
              <button type="submit" className="cta-button primary" style={{ width: '100%' }}>
                <span>Send Message</span>
                <span className="btn-arrow">→</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <div className="logo-mark">MT</div>
            <span>Magus Tech Ltd</span>
          </div>
          <p className="footer-text">© {new Date().getFullYear()} Magus Tech Ltd. All rights reserved.</p>
          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;