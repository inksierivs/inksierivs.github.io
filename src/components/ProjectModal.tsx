import React, { useEffect } from 'react';
import { X, ArrowUpRight, Github, Globe, Lock } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';
import { ProjectIllustration } from './ProjectIllustration';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-hero">
          <div style={{ width: '100%', maxWidth: 300, height: '100%' }}>
            <ProjectIllustration type={project.illustration} />
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close case study"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-content">
          <span className="section-eyebrow" style={{ marginBottom: 6 }}>
            Project {project.index} · {project.category}
          </span>
          <h3
            id="modal-project-title"
            className="serif"
            style={{ margin: 0, fontSize: 34, lineHeight: 1.12 }}
          >
            {project.title}
          </h3>

          <div className="modal-meta">
            <div className="hero-meta-item">
              <span className="hero-meta-label">Year</span>
              <span className="hero-meta-val">{project.year}</span>
            </div>
            <div className="hero-meta-item">
              <span className="hero-meta-label">Role</span>
              <span className="hero-meta-val">{project.role}</span>
            </div>
            <div className="hero-meta-item">
              <span className="hero-meta-label">Focus</span>
              <span className="hero-meta-val">{project.metric}</span>
            </div>
          </div>

          <p className="about-copy" style={{ marginBottom: 12 }}>
            {project.summary}
          </p>
          <p className="about-copy">{project.story}</p>

          <div className="hero-meta-label" style={{ marginTop: 20 }}>
            Key Highlights
          </div>
          <ul className="modal-highlights">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              flexWrap: 'wrap',
              paddingTop: 14,
              borderTop: '1px solid var(--border)',
            }}
          >
            <div className="project-tags" style={{ margin: 0, padding: 0 }}>
              {project.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              {project.liveUrl ? (
                <>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                  >
                    <Globe size={15} />
                    View on Web
                    <ArrowUpRight size={15} />
                  </a>
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-secondary"
                    >
                      <Github size={15} />
                      GitHub
                    </a>
                  ) : (
                    <span className="btn-secondary" style={{ cursor: 'default', opacity: 0.78 }}>
                      <Lock size={14} />
                      Private Repo
                    </span>
                  )}
                </>
              ) : project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  <Github size={15} />
                  View on GitHub
                  <ArrowUpRight size={15} />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
