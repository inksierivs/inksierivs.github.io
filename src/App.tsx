import React, { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  Check,
  Copy,
  FileText,
  Github,
  Mail,
  Moon,
  Phone,
  Sun,
} from 'lucide-react';
import {
  CAPABILITIES,
  CERTIFICATES,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from './data/portfolio';
import { BlackCatMascot } from './components/BlackCatMascot';
import {
  CatLogoMark,
  PawPrintIcon,
  PeekingCat,
  SleepingCatDivider,
} from './components/CatMotifs';
import { ProjectIllustration } from './components/ProjectIllustration';
import { CatPlayground } from './components/CatPlayground';
import { ProjectModal } from './components/ProjectModal';

interface PawStamp {
  id: number;
  x: number;
  y: number;
  rot: number;
}

const CATEGORIES: ProjectCategory[] = ['All', 'AI & Web', 'Web Systems', 'Systems'];

export const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [pawMode, setPawMode] = useState(false);
  const [pawStamps, setPawStamps] = useState<PawStamp[]>([]);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Subtle click paw-print stamps when toggled on
  useEffect(() => {
    if (!pawMode) return;
    const handleClick = (e: MouseEvent) => {
      const id = Date.now() + Math.random();
      const rot = Math.round((Math.random() - 0.5) * 42);
      setPawStamps((prev) => [...prev.slice(-8), { id, x: e.clientX, y: e.clientY, rot }]);
      window.setTimeout(() => {
        setPawStamps((prev) => prev.filter((p) => p.id !== id));
      }, 1350);
    };
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, [pawMode]);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      // Fallback if clipboard API is unavailable
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      {/* Subtle Paw Print Click Trail Overlay */}
      {pawStamps.map((stamp) => (
        <span
          key={stamp.id}
          className="paw-trail-stamp"
          style={
            {
              left: stamp.x,
              top: stamp.y,
              '--paw-rot': `${stamp.rot}deg`,
            } as React.CSSProperties
          }
          aria-hidden="true"
        >
          <PawPrintIcon size={20} color="var(--cat-body)" />
        </span>
      ))}

      {/* Minimalist Sticky Navigation */}
      <header className="navbar">
        <div className="container navbar-inner">
          <a href="#top" className="brand">
            <span className="brand-mark">
              <CatLogoMark />
            </span>
            <span>{PROFILE.brandMark}</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#work" className="nav-link">
              Projects
            </a>
            <a href="#about" className="nav-link">
              About
            </a>
            <a href="#credentials" className="nav-link">
              Credentials
            </a>
            <a href="#play" className="nav-link">
              Playground
            </a>
            <a href="#contact" className="nav-link">
              Contact
            </a>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className={`icon-pill-btn ${pawMode ? 'active' : ''}`}
              onClick={() => setPawMode((v) => !v)}
              aria-pressed={pawMode}
              title="Toggle subtle paw prints on click"
            >
              <PawPrintIcon size={14} />
              <span>Paws</span>
            </button>

            <button
              type="button"
              className="icon-pill-btn"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              aria-label={`Switch to ${theme === 'light' ? 'Midnight dark' : 'Warm paper light'} theme`}
            >
              {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
              <span>{theme === 'light' ? 'Midnight' : 'Daylight'}</span>
            </button>
          </div>
        </div>
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <a href="#work" className="nav-link">
            Projects
          </a>
          <a href="#about" className="nav-link">
            About
          </a>
          <a href="#credentials" className="nav-link">
            Credentials
          </a>
          <a href="#contact" className="nav-link">
            Contact
          </a>
        </nav>
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="availability-badge">
                <span className="availability-dot" aria-hidden="true" />
                <span>Open to IT &amp; Dev opportunities · {PROFILE.location}</span>
              </div>

              <h1 className="hero-title">
                Lianne Dale Tamaño — building <em>thoughtful</em> web &amp; IT systems.
              </h1>

              <p className="hero-subtitle">
                BSIT Dean’s Lister at Gordon College crafting full-stack web apps,
                AI-powered civic platforms, and clean UI/UX — backed by hands-on
                experience in systems integration, networking, and cybersecurity.
              </p>

              <div className="hero-ctas">
                <a href="#work" className="btn-primary">
                  View projects
                  <ArrowDownRight size={16} />
                </a>
                <a
                  href={PROFILE.cvUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  <FileText size={15} />
                  Resume / CV
                </a>
                <a href="#contact" className="btn-secondary">
                  <Mail size={15} />
                  Say hi
                </a>
              </div>

              <div className="hero-meta-row">
                <div className="hero-meta-item">
                  <span className="hero-meta-label">Education</span>
                  <span className="hero-meta-val">{PROFILE.school}</span>
                </div>
                <div className="hero-meta-item">
                  <span className="hero-meta-label">Standing</span>
                  <span className="hero-meta-val">{PROFILE.gwa}</span>
                </div>
                <div className="hero-meta-item">
                  <span className="hero-meta-label">Focus</span>
                  <span className="hero-meta-val">Web Dev · Systems · Security</span>
                </div>
              </div>
            </div>

            <BlackCatMascot theme={theme} />
          </div>
        </section>

        {/* Sleeping Cat Minimalist Divider */}
        <div className="container">
          <SleepingCatDivider />
        </div>

        {/* Selected Projects Section */}
        <section id="work" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="section-eyebrow">01 / Selected Projects</div>
                <h2 className="section-title">Software, AI &amp; web systems</h2>
              </div>

              <div className="filter-bar" role="tablist" aria-label="Filter projects">
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === category}
                    className={`filter-pill ${activeCategory === category ? 'active' : ''}`}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="projects-grid">
              {filteredProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  className="project-card"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="project-visual">
                    <span className="project-index">
                      {project.index} · {project.year}
                    </span>
                    {project.liveUrl && (
                      <span className="project-live-pill">
                        <span className="live-dot" aria-hidden="true" />
                        Live on Web
                      </span>
                    )}
                    <ProjectIllustration type={project.illustration} />
                  </div>

                  <div className="project-body">
                    <div className="project-top-row">
                      <h3 className="project-title">{project.title}</h3>
                      <span className="project-arrow" aria-hidden="true">
                        <ArrowUpRight size={16} />
                      </span>
                    </div>

                    <p className="project-desc">{project.summary}</p>

                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* About, Skills & Experience */}
        <section id="about" className="section">
          <div className="container">
            <div className="section-eyebrow">02 / About &amp; Experience</div>
            <div className="about-grid">
              <div>
                <h2 className="about-lead">
                  Bridging clean human-centered design with dependable systems engineering.
                </h2>
                <p className="about-copy">
                  I’m {PROFILE.fullName}, an Information Technology student from Olongapo
                  City developing practical skills across full-stack web development,
                  systems integration, network architecture, cybersecurity, and system
                  administration.
                </p>
                <p className="about-copy">
                  From shipping AI-enhanced civic PWAs for Barangay New Banicain to
                  leading sponsorships for Gordon College’s Startup Tech Booth 2026, I
                  enjoy turning real community needs into calm, reliable software.
                </p>

                <div className="about-cat-note">
                  <span style={{ flexShrink: 0, marginTop: 2 }}>
                    <PawPrintIcon size={16} color="var(--cat-eye)" />
                  </span>
                  <span>
                    <strong>Little note:</strong> Best paired with minimalist interfaces,
                    late-night debugging sessions, and a curious black cat keeping watch
                    on the screen.
                  </span>
                </div>
              </div>

              <div>
                <div className="capabilities-list">
                  {CAPABILITIES.map((cap) => (
                    <div key={cap.title} className="capability-card">
                      <h3 className="capability-title">{cap.title}</h3>
                      <p className="capability-desc">{cap.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="timeline">
                  {EXPERIENCE.map((item) => (
                    <div key={item.role} className="timeline-row">
                      <span className="timeline-period">{item.period}</span>
                      <div>
                        <div className="timeline-role">{item.role}</div>
                        <div className="timeline-place">{item.place}</div>
                        <p className="timeline-detail">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Education & Certifications */}
        <section id="credentials" className="section" style={{ paddingTop: 16 }}>
          <div className="container">
            <div className="section-eyebrow">
              <Award size={13} aria-hidden="true" />
              <span>03 / Education &amp; Certifications</span>
            </div>
            <h2 className="section-title">Academic foundation &amp; credentials</h2>

            <div className="edu-grid">
              {EDUCATION.map((edu) => (
                <div key={edu.school} className="edu-card">
                  <span className="timeline-period">{edu.period}</span>
                  <div className="timeline-role" style={{ fontSize: 17, marginTop: 4 }}>
                    {edu.school}
                  </div>
                  <div className="timeline-place">{edu.degree}</div>
                  <span className="edu-honor">{edu.honor}</span>
                </div>
              ))}
            </div>

            <div className="certs-grid">
              {CERTIFICATES.map((cert) => (
                <div key={cert.title} className="cert-item">
                  <div>
                    <div className="cert-title">{cert.title}</div>
                    <div className="cert-issuer">{cert.issuer}</div>
                  </div>
                  <span className="cert-date">{cert.date}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tasteful Interactive Cat Playground */}
        <section id="play" className="section" style={{ paddingTop: 24 }}>
          <div className="container">
            <CatPlayground />
          </div>
        </section>

        {/* Contact & Peeking Black Cat */}
        <section id="contact" className="contact-section">
          <div className="container">
            <div className="contact-card-wrapper">
              <div className="peeking-cat-anchor">
                <PeekingCat />
              </div>

              <div className="contact-card">
                <div>
                  <div className="section-eyebrow">04 / Contact</div>
                  <h2 className="contact-heading">
                    Let’s build something useful and thoughtful together.
                  </h2>
                  <p className="contact-sub">
                    Based in {PROFILE.location} — open to internships, junior web/IT roles,
                    and collaborative software projects.
                  </p>
                </div>

                <div className="contact-actions">
                  <button
                    type="button"
                    className="email-copy-btn"
                    onClick={handleCopyEmail}
                  >
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                    <span>{copied ? `Copied ${PROFILE.email}` : PROFILE.email}</span>
                  </button>

                  <div className="social-row">
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="social-link"
                    >
                      <Github size={13} /> GitHub <ArrowUpRight size={13} />
                    </a>
                    <a href={`mailto:${PROFILE.email}`} className="social-link">
                      <Mail size={13} /> Email directly
                    </a>
                    <a href={`tel:${PROFILE.phoneHref}`} className="social-link">
                      <Phone size={13} /> {PROFILE.phone}
                    </a>
                    <a
                      href={PROFILE.cvUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="social-link"
                    >
                      <FileText size={13} /> Download CV <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="container footer">
        <span>
          © {new Date().getFullYear()} {PROFILE.shortName} · Olongapo City, Philippines
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <PawPrintIcon size={13} color="var(--cat-eye)" />
          <span>Supervised by Kuro the black cat</span>
        </span>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
};

export default App;
