import { useScrollReveal } from '../hooks/useAnimations'

interface Project {
  title: string
  description: string
  technologies: string[]
  github: string
  live: string
  featured: boolean
}

const projects: Project[] = [
  {
    title: 'Nike Landing Page Clone',
    description: 'A pixel-perfect clone of the Nike landing page featuring product showcases, responsive navigation, hero section with animations, and mobile-first design.',
    technologies: ['HTML5', 'CSS3', 'Tailwind CSS'],
    github: '#',
    live: '#',
    featured: true,
  },

  {
    title: 'Baumeister Website Clone',
    description: 'A responsive clone of the Baumeister construction company website featuring project portfolios, service sections, and professional corporate design.',
    technologies: ['HTML5', 'CSS3', 'Tailwind CSS'],
    github: '#',
    live: '#',
    featured: false,
  },
  {
    title: 'FeWo-direkt Landing Page',
    description: 'A vacation rental platform landing page clone with property search, filtering options, and attractive destination showcases.',
    technologies: ['HTML5', 'Tailwind CSS', 'JavaScript'],
    github: '#',
    live: '#',
    featured: false,
  },
  {
    title: 'LMU München Website Clone',
    description: 'A clone of the Ludwig-Maximilians-Universität München website with academic program listings, news sections, and institutional navigation.',
    technologies: ['HTML5', 'CSS3', 'Tailwind CSS'],
    github: '#',
    live: '#',
    featured: false,
  },
  {
    title: 'Restaurant Website',
    description: 'Full restaurant website with online menu, gallery section, reservation form, and location map. Built with clean, semantic HTML.',
    technologies: ['HTML5', 'CSS3', 'Tailwind CSS'],
    github: '#',
    live: '#',
    featured: false,
  },
  {
    title: 'E-Commerce Landing Page',
    description: 'A modern, responsive e-commerce landing page with product cards, hero section, testimonials, and a clean call-to-action design.',
    technologies: ['HTML5', 'Tailwind CSS', 'JavaScript'],
    github: '#',
    live: '#',
    featured: true,
  },
]

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const gradients = [
    'from-primary-600/30 via-primary-700/20 to-secondary-500/10',
    'from-secondary-500/30 via-primary-600/20 to-accent-400/10',
    'from-accent-400/20 via-primary-600/20 to-secondary-500/10',
    'from-primary-600/20 via-secondary-500/20 to-primary-800/10',
    'from-secondary-500/20 via-accent-400/10 to-primary-600/20',
  ]

  return (
    <div className={`glass-card group hover:-translate-y-2 transition-all duration-500`}>
      {/* Project Image Placeholder */}
      <div className={`relative h-48 lg:h-56 overflow-hidden bg-gradient-to-br ${gradients[index % 5]}`}>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform duration-500">
              <svg className="w-8 h-8 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
              </svg>
            </div>
            <span className="text-xs text-white/40">{project.title}</span>
          </div>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-dark-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-primary-600 transition-all duration-300 hover:scale-110"
            aria-label={`View ${project.title} on GitHub`}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-primary-600 transition-all duration-300 hover:scale-110"
            aria-label={`View ${project.title} live demo`}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>

        {/* Featured badge */}
        {project.featured && (
          <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-accent-400/90 text-dark-950 text-xs font-bold">
            Featured
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary-400 transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-dark-400 leading-relaxed mb-4 line-clamp-3">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs px-2.5 py-1 rounded-full bg-primary-600/10 text-primary-400 border border-primary-600/20"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const { ref } = useScrollReveal()

  return (
    <section id="projects" className="py-20 lg:py-28 relative" aria-labelledby="projects-heading">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-950/5 to-transparent pointer-events-none" />

      <div ref={ref} className="reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="section-heading">
          <span className="section-label">My Work</span>
          <h2 id="projects-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto mt-4">
            Website clones and custom projects that showcase my skills
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        {/* View More */}
        <div className="text-center mt-12">
          <a
            href="https://github.com/ora-nova"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            View All on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
