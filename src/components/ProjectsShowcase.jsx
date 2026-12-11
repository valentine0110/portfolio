
import React, { useState, useMemo } from 'react';
import TiltCard from './TiltCard';

export const projectsData = [
  {
    id: 'real-estate',
    number: '01',
    category: 'Web App',
    type: 'REAL ESTATE PLATFORM',
    title: 'Haven Property Co.',
    shortDesc:
      'A real estate listing platform with a custom CMS for managing property listings and enquiries. Includes property search, advanced filters, property comparisons, and viewing requests.',

    architecture:
      'Built with React 18, React Router 7, and Vite 5, using custom CSS for styling. Supabase provides the PostgreSQL database, authentication, Row Level Security, and image storage. Public property data is separated from private brokerage information.',

    features: [
      'Property search with autocomplete and advanced filters',
      'Compare up to three properties side by side',
      'Mortgage and EMI calculator with payment breakdown',
      'Property galleries and detailed listing pages',
      'Property shortlists with sharing support',
      'Viewing requests and enquiry management',
      'Staff CMS with role-based access',
      'Property listing and media management',
    ],

    tags: [
      'React',
      'React Router',
      'Vite',
      'JavaScript',
      'Supabase',
      'PostgreSQL',
      'CSS',
    ],

    github: 'https://github.com/valentine0110/haven-website',
    demo: 'https://haven-website-991.pages.dev',
  },

  {
    id: 'wplogpose',
    number: '02',
    category: 'Security Tool',
    type: 'WORDPRESS SECURITY TOOL',
    title: 'WP_Log_Pose',
    shortDesc:
      'A Python-based command-line toolkit for authorized WordPress security testing. It combines username enumeration, passive vulnerability checks, and credential testing in one tool.',

    architecture:
      'Written in Python 3.10+ using Requests and urllib3. The modular structure separates HTTP handling, username enumeration, vulnerability checks, and report generation. Supports concurrent requests and streams wordlists instead of loading them entirely into memory.',

    features: [
      'Username enumeration through four methods',
      'Ten passive WordPress vulnerability checks',
      'Threaded credential testing',
      'Automatic mode for running available test methods',
      'Multiple report formats: TXT, JSON, CSV, HTML, and Markdown',
      'Command-line interface with configurable options',
      'Designed for authorized security testing',
    ],

    tags: [
      'Python',
      'WordPress',
      'CLI',
      'Security Testing',
      'Automation',
    ],

    github: 'https://github.com/valentine0110/WP_Log_Pose',
    demo: null,
  },

  {
    id: 'event-planner',
    number: '03',
    category: 'Web App',
    type: 'EVENT & WEDDING WEBSITE',
    title: 'Event Planner Website',
    shortDesc:
      'A website for a wedding and event planning business, featuring service pages, an image gallery, testimonials, and an enquiry form. Includes a protected admin CMS for managing website content.',

    architecture:
      'Built with React 19, Vite 7, Framer Motion, and custom CSS. Supabase handles authentication, enquiry submissions, gallery data, testimonials, and image storage. The admin section uses Supabase authentication and Row Level Security.',

    features: [
      'Responsive pages for home, about, services, and gallery',
      'Animated page transitions and scroll effects',
      'Filterable image gallery with lightbox',
      'Testimonials and FAQ sections',
      'Enquiry form connected to Supabase',
      'Protected admin dashboard',
      'Gallery and testimonial management',
      'Enquiry inbox with status management',
    ],

    tags: [
      'React',
      'JavaScript',
      'Vite',
      'Framer Motion',
      'Supabase',
      'CSS',
    ],

    github: 'https://github.com/valentine0110/eventplanner-site',
    demo: 'https://event-site-e5c.pages.dev/',
  },

  {
    id: 'portfolio-site',
    number: '04',
    category: 'This Site',
    type: 'PERSONAL PORTFOLIO',
    title: 'Personal Portfolio',
    shortDesc:
      'My personal portfolio for showcasing development projects and security research. Includes an interactive visual section, project filtering, and detailed project views.',

    architecture:
      'Built with React 18 and Vite 5, using custom CSS and JavaScript. The interface includes interactive visual elements, perspective-tilt project cards, category filtering, and project detail modals. Security research notes are maintained separately to document responsible disclosures.',

    features: [
      'Interactive Earth visual with a rotatable geometric barrier',
      'Responsive dark interface with perspective tilt cards',
      'Project search and category filters',
      'Project details in an interactive modal',
      'Documented responsible disclosures to CERT-In',
    ],

    tags: [
      'React',
      'Vite',
      'JavaScript',
      'CSS',
    ],

    github: 'https://github.com/valentine0110/portfolio',
    demo: 'https://valentine00.pages.dev/',
  },

  {
    id: 'messaging-app',
    number: '05',
    category: 'Web App',
    type: 'MESSAGING APP',
    title: 'DuoChat',
    shortDesc:
      'A private 1-on-1 messaging web app for two people or small groups of trusted contacts. Users can find each other through usernames or friend codes and exchange text messages, photos, GIFs, stickers, voice notes, and files.',

    architecture:
      'Built with React 18, TypeScript, Tailwind CSS, and Vite. Supabase provides authentication, PostgreSQL, Realtime subscriptions, Row Level Security, and private file storage. Edge Functions handle features such as GIF search and push notifications. Includes a service worker for PWA functionality and Cloudflare Pages deployment support. It uses standard application-level security rather than end-to-end encryption.',

    features: [
      'Username and password-based accounts',
      'Find contacts using usernames or friend codes',
      'Real-time 1-on-1 conversations',
      'Message replies, reactions, editing, and forwarding',
      'Photo, GIF, sticker, and voice message support',
      'View-once photo sharing',
      'File attachments up to 25 MB',
      'Online status, typing indicators, and read receipts',
      'Web push notifications',
      'Chat search, pin, archive, and mute options',
      'Message drafts and offline text retries',
      'Responsive interface with light and dark themes',
      'Installable Progressive Web App (PWA)',
    ],

    tags: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Vite',
      'Supabase',
      'PostgreSQL',
      'PWA',
      'Cloudflare',
    ],

    github: 'https://github.com/valentine0110/DuoChat',
    demo: null,
  },
];

export default function ProjectsShowcase() {
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = [
    'All',
    'Web App',
    'Security Tool',
    'This Site',
  ];

  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const matchCategory =
        activeTab === 'All' ||
        project.category === activeTab;

      const query = searchQuery.toLowerCase().trim();

      const matchSearch =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.shortDesc.toLowerCase().includes(query) ||
        project.tags.some((tag) =>
          tag.toLowerCase().includes(query)
        ) ||
        project.type.toLowerCase().includes(query);

      return matchCategory && matchSearch;
    });
  }, [activeTab, searchQuery]);

  return (
    <div className="projects-showcase-container">

      {/* Filter and Search Bar */}
      <div className="projects-controls-bar">
        <div className="category-pills">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`cat-pill ${
                activeTab === cat ? 'active' : ''
              }`}
              onClick={() => setActiveTab(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="project-search-box">
          <span className="search-icon">⌕</span>

          <input
            type="text"
            className="search-input"
            value={searchQuery}
            onChange={(e) =>
              setSearchQuery(e.target.value)
            }
            placeholder="Filter projects"
            aria-label="Search projects"
          />

          {searchQuery && (
            <button
              className="clear-search-btn"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <TiltCard
            key={project.id}
            className="project-tilt-card"
            maxTilt={8}
            perspective={1000}
          >
            <div className="card-top-bar">
              <span className="card-number">
                {project.number}
              </span>

              <span className="card-type-tag">
                {project.type}
              </span>
            </div>

            <div className="card-body-content">
              <h3 className="card-project-title">
                {project.title}
              </h3>

              <p className="card-project-desc">
                {project.shortDesc}
              </p>

              <div className="card-tags-cloud">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="tech-badge"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="card-action-bar">
              <button
                className="btn-inspect-dossier"
                onClick={() =>
                  setSelectedProject(project)
                }
              >
                <span>Details</span>
                <span className="btn-icon">→</span>
              </button>

              <div className="card-ext-links">
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-ext-btn demo-btn"
                    title="Open Live Deployment"
                  >
                    Demo ↗
                  </a>
                )}

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-ext-btn git-btn"
                  title="Open GitHub Repository"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </TiltCard>
        ))}

        {/* Empty Search Results */}
        {filteredProjects.length === 0 && (
          <div className="no-projects-found">
            <p>No projects match your current search.</p>

            <button
              className="btn btn-secondary"
              onClick={() => {
                setActiveTab('All');
                setSearchQuery('');
              }}
            >
              Reset Filter
            </button>
          </div>
        )}
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="modal-container dossier-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <div className="modal-header">
              <div className="modal-header-meta">
                <span className="dossier-id">
                  PROJECT // {selectedProject.number}
                </span>

                <span className="dossier-cat">
                  {selectedProject.type}
                </span>
              </div>

              <button
                className="modal-close-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                ✕
              </button>
            </div>

            <div className="modal-scroll-body">
              <h2 id="project-modal-title">
                {selectedProject.title}
              </h2>

              <p className="dossier-lead">
                {selectedProject.shortDesc}
              </p>

              <div className="dossier-section">
                <h4>Overview & Stack</h4>
                <p>{selectedProject.architecture}</p>
              </div>

              <div className="dossier-section">
                <h4>Features</h4>

                <ul className="dossier-feature-list">
                  {selectedProject.features.map(
                    (feature) => (
                      <li key={feature}>
                        <span className="feat-check">
                          ✓
                        </span>

                        <span>{feature}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>

              <div className="dossier-section">
                <h4>Technologies</h4>

                <div className="card-tags-cloud">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="tech-badge"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="modal-actions-row">
                {selectedProject.demo && (
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Live Demo ↗
                  </a>
                )}

                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
