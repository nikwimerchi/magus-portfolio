// src/App.tsx
import { useState } from 'react';

// --- TypeScript Types ---
type FileId = 'home' | 'about' | 'projects' | 'skills' | 'experience' | 'contact' | 'readme';

interface FileData {
  id: FileId;
  name: string;
  icon: string;
  iconClass: string;
  language: string;
  content: React.ReactNode;
}

// --- File Data & Content ---
const files: Record<FileId, FileData> = {
  home: {
    id: 'home',
    name: 'home.tsx',
    icon: '⚛',
    iconClass: 'icon-tsx',
    language: 'TypeScript React',
    content: (
      <div className="hero-section">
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
          <button className="cta-button primary">
            <span>View Our Work</span>
            <span className="btn-arrow">→</span>
          </button>
          <button className="cta-button secondary">
            Get In Touch
          </button>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-value">5+</span>
            <span className="stat-label">Years Experience</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-value">40+</span>
            <span className="stat-label">Projects Shipped</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-value">100%</span>
            <span className="stat-label">Client Satisfaction</span>
          </div>
        </div>
      </div>
    )
  },
  about: {
    id: 'about',
    name: 'about.html',
    icon: '5',
    iconClass: 'icon-html',
    language: 'HTML',
    content: (
      <div className="about-section">
        <div className="section-header">
          <span className="section-tag">01 — About</span>
          <h1>Who <span className="gradient-text">We Are</span></h1>
        </div>
        <p className="lead">
          We are a passionate team of developers specializing in modern web technologies, cloud architecture, and scalable software solutions.
        </p>
        <p>
          Our mission is to turn complex ideas into elegant, functional code. With over 5 years of experience, we have helped startups and enterprises build robust digital products that scale.
        </p>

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
    )
  },
  projects: {
    id: 'projects',
    name: 'projects.js',
    icon: 'JS',
    iconClass: 'icon-js',
    language: 'JavaScript',
    content: (
      <div className="projects-section">
        <div className="section-header">
          <span className="section-tag">02 — Work</span>
          <h1>Selected <span className="gradient-text">Projects</span></h1>
          <p className="lead">A curated selection of our recent builds.</p>
        </div>

        <div className="projects-grid">
          <div className="project-card">
            <div className="project-top">
              <div className="project-icon">🛒</div>
              <span className="project-year">2024</span>
            </div>
            <h3>Project Alpha</h3>
            <p>A full-stack e-commerce platform with real-time inventory, Stripe payments, and an admin dashboard.</p>
            <div className="tech-tags">
              <span className="tech-tag">React</span>
              <span className="tech-tag">Node.js</span>
              <span className="tech-tag">MongoDB</span>
            </div>
            <div className="project-links">
              <a href="#github" className="project-link">GitHub <span>↗</span></a>
              <a href="#live" className="project-link primary-link">Live Demo <span>↗</span></a>
            </div>
          </div>

          <div className="project-card">
            <div className="project-top">
              <div className="project-icon">💬</div>
              <span className="project-year">2024</span>
            </div>
            <h3>Project Beta</h3>
            <p>A real-time chat application with WebSocket integration, presence tracking, and end-to-end encryption.</p>
            <div className="tech-tags">
              <span className="tech-tag">Vue</span>
              <span className="tech-tag">Firebase</span>
              <span className="tech-tag">WebSockets</span>
            </div>
            <div className="project-links">
              <a href="#github" className="project-link">GitHub <span>↗</span></a>
              <a href="#live" className="project-link primary-link">Live Demo <span>↗</span></a>
            </div>
          </div>

          <div className="project-card">
            <div className="project-top">
              <div className="project-icon">📊</div>
              <span className="project-year">2023</span>
            </div>
            <h3>Project Gamma</h3>
            <p>An analytics dashboard providing actionable insights for SaaS businesses with real-time data.</p>
            <div className="tech-tags">
              <span className="tech-tag">Next.js</span>
              <span className="tech-tag">TypeScript</span>
              <span className="tech-tag">PostgreSQL</span>
            </div>
            <div className="project-links">
              <a href="#github" className="project-link">GitHub <span>↗</span></a>
              <a href="#live" className="project-link primary-link">Live Demo <span>↗</span></a>
            </div>
          </div>

          <div className="project-card">
            <div className="project-top">
              <div className="project-icon">🎨</div>
              <span className="project-year">2023</span>
            </div>
            <h3>Project Delta</h3>
            <p>A collaborative design tool with real-time multiplayer editing and vector graphics support.</p>
            <div className="tech-tags">
              <span className="tech-tag">React</span>
              <span className="tech-tag">Canvas API</span>
              <span className="tech-tag">CRDTs</span>
            </div>
            <div className="project-links">
              <a href="#github" className="project-link">GitHub <span>↗</span></a>
              <a href="#live" className="project-link primary-link">Live Demo <span>↗</span></a>
            </div>
          </div>
        </div>
      </div>
    )
  },
  skills: {
    id: 'skills',
    name: 'skills.json',
    icon: '{ }',
    iconClass: 'icon-json',
    language: 'JSON',
    content: (
      <div className="skills-section">
        <div className="section-header">
          <span className="section-tag">03 — Stack</span>
          <h1>Technical <span className="gradient-text">Expertise</span></h1>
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
            <h3>Backend &amp; DevOps</h3>
            <div className="skill-item">
              <div className="skill-name"><span>Node.js / Python</span><span className="skill-pct">85%</span></div>
              <div className="skill-bar"><div className="skill-fill" style={{ width: '85%' }}></div></div>
            </div>
            <div className="skill-item">
              <div className="skill-name"><span>PostgreSQL / MongoDB</span><span className="skill-pct">80%</span></div>
              <div className="skill-bar"><div className="skill-fill" style={{ width: '80%' }}></div></div>
            </div>
            <div className="skill-item">
              <div className="skill-name"><span>Docker / AWS</span><span className="skill-pct">75%</span></div>
              <div className="skill-bar"><div className="skill-fill" style={{ width: '75%' }}></div></div>
            </div>
            <div className="skill-item">
              <div className="skill-name"><span>CI / CD Pipelines</span><span className="skill-pct">70%</span></div>
              <div className="skill-bar"><div className="skill-fill" style={{ width: '70%' }}></div></div>
            </div>
          </div>
        </div>
      </div>
    )
  },
  experience: {
    id: 'experience',
    name: 'experience.ts',
    icon: 'TS',
    iconClass: 'icon-ts',
    language: 'TypeScript',
    content: (
      <div className="experience-section">
        <div className="section-header">
          <span className="section-tag">04 — Journey</span>
          <h1>Work <span className="gradient-text">Experience</span></h1>
        </div>

        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-date">2021 — Present</div>
            <div className="timeline-content">
              <h3>Senior Developer</h3>
              <h4>Tech Corp</h4>
              <p>Lead the frontend architecture for a large-scale SaaS platform. Mentored 4 junior developers and improved app performance by 40% through code splitting and lazy loading.</p>
              <div className="tech-tags" style={{ marginTop: '12px' }}>
                <span className="tech-tag">React</span>
                <span className="tech-tag">TypeScript</span>
                <span className="tech-tag">AWS</span>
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
    )
  },
  contact: {
    id: 'contact',
    name: 'contact.css',
    icon: '#',
    iconClass: 'icon-css',
    language: 'CSS',
    content: (
      <div className="contact-section">
        <div className="section-header">
          <span className="section-tag">05 — Contact</span>
          <h1>Let's Build <span className="gradient-text">Together</span></h1>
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
                <p>0788231234</p>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon">✉️</div>
              <div>
                <span className="info-label">Email</span>
                <p>hello@magustech.com</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={(e) => { e.preventDefault(); alert("Message sent!"); }}>
            <div className="form-row">
              <div className="form-group">
                <label>Name</label>
                <input type="text" placeholder="John Doe" required />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="john@example.com" required />
              </div>
            </div>
            <div className="form-group">
              <label>Subject</label>
              <input type="text" placeholder="Project inquiry" required />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea rows={5} placeholder="Tell us about your project..." required></textarea>
            </div>
            <button type="submit" className="cta-button primary" style={{ width: '100%' }}>
              <span>Send Message</span>
              <span className="btn-arrow">→</span>
            </button>
          </form>
        </div>
      </div>
    )
  },
  readme: {
    id: 'readme',
    name: 'README.md',
    icon: 'M↓',
    iconClass: 'icon-md',
    language: 'Markdown',
    content: (
      <div className="markdown-content">
        <h1># Magus Tech Ltd</h1>
        <p>Welcome to the official portfolio of <strong>Magus Tech Ltd</strong>.</p>
        <h2>## About</h2>
        <p>A full-stack development studio focused on building modern, scalable web applications.</p>
        <h2>## Contact</h2>
        <ul>
          <li><strong>Phone:</strong> 0788231234</li>
          <li><strong>Email:</strong> hello@magustech.com</li>
        </ul>
        <h2>## Tech Stack</h2>
        <p>React · TypeScript · Node.js · PostgreSQL · AWS · Docker</p>
        <h2>## Setup</h2>
        <p>This portfolio is built with React + Vite, styled to mimic a VS Code environment.</p>
        <div className="code-block">
          <p><span className="comment"># Install dependencies</span></p>
          <p><span className="function">npm</span> <span className="string">install</span></p>
          <p style={{ marginTop: '8px' }}><span className="comment"># Start dev server</span></p>
          <p><span className="function">npm</span> <span className="string">run dev</span></p>
        </div>
      </div>
    )
  }
};

// --- Main App Component ---
function App() {
  const [activeFileId, setActiveFileId] = useState<FileId>('home');
  const activeFile = files[activeFileId];

  return (
    <>
      {/* Animated background */}
      <div className="aurora-bg" aria-hidden="true">
        <div className="aurora aurora-1"></div>
        <div className="aurora aurora-2"></div>
        <div className="aurora aurora-3"></div>
      </div>
      <div className="grain" aria-hidden="true"></div>

      {/* Activity Bar */}
      <div className="activity-bar">
        <div className="activity-icon active" title="Explorer">📁</div>
        <div className="activity-icon" title="Search">🔍</div>
        <div className="activity-icon" title="Source Control">🌿</div>
        <div className="activity-icon" title="Debug">🐞</div>
        <div className="activity-icon" title="Extensions">🧩</div>
      </div>

      {/* Sidebar */}
      <div className="sidebar">
        <div className="profile-section">
          <div className="profile-avatar-wrap">
            <div className="profile-avatar">MT</div>
          </div>
          <div className="profile-info">
            <h3>Magus Tech Ltd</h3>
            <p>Full Stack Developers</p>
          </div>
        </div>

        <div className="explorer-title">Explorer</div>
        <div className="folder-header">
          <span className="chevron">▼</span>
          <span>PORTFOLIO</span>
        </div>
        <div className="file-list">
          {(Object.keys(files) as FileId[]).map((key) => {
            const file = files[key];
            return (
              <div
                key={file.id}
                className={`file-item ${activeFileId === file.id ? 'active' : ''}`}
                onClick={() => setActiveFileId(file.id)}
              >
                <div className={`icon ${file.iconClass}`}>{file.icon}</div>
                <span className="file-name">{file.name}</span>
                {activeFileId === file.id && <span className="active-dot"></span>}
              </div>
            );
          })}
        </div>

        <div className="sidebar-footer">
          <div className="sidebar-footer-item">
            <span className="badge-dot small"></span>
            Online
          </div>
        </div>
      </div>

      {/* Main Editor Area */}
      <div className="editor-area">
        <div className="tabs">
          <div className="tab active">
            <span className={`icon ${activeFile.iconClass}`}>{activeFile.icon}</span>
            <span className="tab-name">{activeFile.name}</span>
            <span className="tab-dot"></span>
            <span className="close">×</span>
          </div>
        </div>

        <div className="breadcrumbs">
          <span>portfolio</span>
          <span className="crumb-chevron">›</span>
          <span>src</span>
          <span className="crumb-chevron">›</span>
          <span className="crumb-active">{activeFile.name}</span>
        </div>

        <div className="content-container">
          <div className="file-content active" key={activeFileId}>
            {activeFile.content}
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <div className="status-bar">
        <div className="status-left">
          <div className="status-item brand">
            <span className="brand-dot"></span>
            main*
          </div>
          <div className="status-item">⭕ 0</div>
          <div className="status-item">⚠ 0</div>
        </div>
        <div className="status-right">
          <div className="status-item accent">{activeFile.language}</div>
          <div className="status-item">UTF-8</div>
          <div className="status-item">LF</div>
          <div className="status-item">Prettier ✓</div>
        </div>
      </div>
    </>
  );
}

export default App;