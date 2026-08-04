import React, { useState } from 'react';
import './App.css';

const personalInfo = {
  name: 'Nirmal Acharya',
  title: 'IT Professional & Web Developer',
  location: 'Chitwan, Nepal',
  summary: 'I build polished web experiences and reliable IT workflows. My focus is on smart design, clean delivery, and systems that work for real users.',
  email: 'nirmalacharya68@gmail.com',
  github: 'https://github.com/Furzy1595',
  linkedin: 'https://linkedin.com',
};

const skills = [
  { title: 'Frontend', tags: ['React', 'JavaScript', 'HTML', 'CSS'] },
  { title: 'Cloud & Backend', tags: ['Node.js', 'Cloudflare', 'Vercel', 'APIs'] },
  { title: 'Systems', tags: ['Network Support', 'CCTV', 'Linux', 'Troubleshooting'] },
];

const experiences = [
  {
    date: 'Dec 2025 - Present',
    role: 'Assistant IT Officer',
    company: 'Ankuram Academy',
    details: 'Maintaining campus systems and servers, supporting networks, and delivering communication tools for staff and students.',
  },
  {
    date: 'Feb 2025 - Present',
    role: 'Co-Founder and Developer',
    company: 'Netronix Innovations',
    details: 'Installed local networks, CCTV systems, Software and Web applications.',
  },
];

const projects = [
  {
    title: 'Shopfront UI',
    description: 'A responsive storefront interface with intuitive navigation and polished layout.',
    tags: ['React', 'Responsive', 'UI'],
    link: '#',
  },
  {
    title: 'Custom Domain Workflow',
    description: 'A custom domain deployment setup built with Cloudflare and Vercel for stable delivery.',
    tags: ['Cloudflare', 'DNS', 'Deployment'],
    link: '#',
  },
];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  return (
    <div className="site-shell">
      <nav className="topbar">
        <button className="brand" onClick={() => scrollTo('home')}>
          {personalInfo.name}
        </button>
        <div className="nav-items">
          {['home', 'about', 'skills', 'experience', 'projects', 'contact'].map((section) => (
            <button
              key={section}
              className={`nav-button ${activeSection === section ? 'active' : ''}`}
              onClick={() => scrollTo(section)}
            >
              {section === 'home' ? 'Home' : section.charAt(0).toUpperCase() + section.slice(1)}
            </button>
          ))}
        </div>
      </nav>

      <header id="home" className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Built for clarity and reliability</span>
          <h1>Web experiences that look professional and work without friction.</h1>
          <p>{personalInfo.summary}</p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={() => scrollTo('projects')}>
              View Work
            </button>
            <a className="button button-secondary" href={`mailto:${personalInfo.email}`}>
              Contact
            </a>
          </div>
        </div>

        <div className="hero-panel-grid">
          <div className="hero-panel card">
            <strong>4+ years</strong>
            <p>Designing and maintaining systems for modern workflows.</p>
          </div>
          <div className="hero-panel card">
            <strong>Reliable delivery</strong>
            <p>Focused on polished interfaces and stable deployments.</p>
          </div>
          <div className="hero-panel card">
            <strong>Practical approach</strong>
            <p>Useful features over flashy effects.</p>
          </div>
        </div>
      </header>

      <section id="about" className="section section-alt about-section">
        <div className="section-header">
          <span className="section-label">About</span>
          <h2>Clean design meets dependable infrastructure.</h2>
        </div>
        <div className="about-grid">
          <div className="about-panel card">
            <h3>What I do</h3>
            <p>
              I create interfaces that are easy to use and systems that stay online. The goal is a strong experience without unnecessary complexity.
            </p>
            <ul className="about-list">
              <li>Frontend pages with thoughtful spacing and hierarchy.</li>
              <li>Cloud-based deployment and DNS setup that stay stable.</li>
              <li>Local IT support for networks, CCTV, and device maintenance.</li>
            </ul>
          </div>
          <div className="about-panel contact-card card">
            <div>
              <h3>Profile</h3>
              <p>{personalInfo.title}</p>
              <p>{personalInfo.location}</p>
            </div>
            <div className="info-row">
              <span>Email</span>
              <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
            </div>
            <div className="info-row">
              <span>GitHub</span>
              <a href={personalInfo.github} target="_blank" rel="noreferrer">
                View profile
              </a>
            </div>
            <div className="info-row">
              <span>LinkedIn</span>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">
                Connect
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="section skills-section">
        <div className="section-header">
          <span className="section-label">Skills</span>
          <h2>Tools that support real projects.</h2>
        </div>
        <div className="skill-grid">
          {skills.map((skill) => (
            <div key={skill.title} className="skill-card card">
              <h4>{skill.title}</h4>
              <div className="skill-tags">
                {skill.tags.map((tag) => (
                  <span key={tag} className="skill-pill">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="experience" className="section section-alt experience-section">
        <div className="section-header">
          <span className="section-label">Experience</span>
          <h2>Roles that combine support and software.</h2>
        </div>
        <div className="timeline">
          {experiences.map((item) => (
            <div key={`${item.company}-${item.date}`} className="timeline-entry card">
              <div className="timeline-meta">
                <span className="timeline-date">{item.date}</span>
                <span className="timeline-role">{item.role}</span>
              </div>
              <p className="timeline-company">{item.company}</p>
              <p>{item.details}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="section projects-section">
        <div className="section-header">
          <span className="section-label">Projects</span>
          <h2>Delivered with clarity and purpose.</h2>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <div key={project.title} className="project-card card">
              <div>
                <h4>{project.title}</h4>
                <p>{project.description}</p>
              </div>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="skill-pill">
                    {tag}
                  </span>
                ))}
              </div>
              <a className="project-link" href={project.link}>
                View project
              </a>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section section-alt contact-section">
        <div className="section-header">
          <span className="section-label">Contact</span>
          <h2>Let's get your next project moving.</h2>
        </div>
        <div className="contact-panel card">
          <p>
            If you need a polished website, deployment setup, or IT support that is dependable and easy to maintain, let’s connect.
          </p>
          <a className="button button-primary" href={`mailto:${personalInfo.email}`}>
            Email me
          </a>
        </div>
      </section>

      <footer className="footer">
        <p>© {new Date().getFullYear()} {personalInfo.name}. Built for practical web work.</p>
      </footer>
    </div>
  );
}
