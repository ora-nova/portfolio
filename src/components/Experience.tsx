import { useScrollReveal } from '../hooks/useAnimations'

const timeline = [
  {
    type: 'education' as const,
    title: 'Bachelor of Science in Computer Science',
    organization: 'University / College',
    period: '2025 — Present',
    description: 'Currently pursuing a degree in Computer Science with a focus on software development and web technologies.',
    current: true,
  },
  {
    type: 'experience' as const,
    title: 'Self-Taught Frontend Developer',
    organization: 'Self-Learning & Practice',
    period: '2025 — Present',
    description: 'Building responsive websites through website clones (Nike, Apple, Spotify) and custom projects. Learning HTML, CSS, Tailwind CSS, and JavaScript.',
    current: true,
  },
  {
    type: 'education' as const,
    title: 'Web Development Fundamentals',
    organization: 'Online Learning Platforms',
    period: '2025',
    description: 'Completed courses in HTML5, CSS3, Tailwind CSS, JavaScript ES6, Git & GitHub, and responsive web design.',
    current: false,
  },
]

export default function Experience() {
  const { ref } = useScrollReveal()

  return (
    <section id="experience" className="py-20 lg:py-28 relative" aria-labelledby="experience-heading">
      <div ref={ref} className="reveal max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="section-heading">
          <span className="section-label">My Journey</span>
          <h2 id="experience-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Experience & <span className="gradient-text">Education</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto mt-4">
            My learning path and milestones so far
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-600 via-secondary-500 to-transparent md:-translate-x-px" />

          <div className="space-y-12">
            {timeline.map((item, i) => (
              <div
                key={i}
                className={`relative flex flex-col md:flex-row items-start ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
                  <div
                    className={`w-4 h-4 rounded-full border-4 ${
                      item.current
                        ? 'bg-primary-600 border-primary-400 shadow-glow-primary'
                        : 'bg-dark-800 border-dark-600'
                    }`}
                  />
                </div>

                {/* Content */}
                <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                  <div className="glass-card p-6 hover:border-primary-600/30 transition-all duration-300 group">
                    {/* Type Badge */}
                    <span
                      className={`inline-block text-xs font-bold uppercase tracking-wider mb-3 px-3 py-1 rounded-full ${
                        item.type === 'education'
                          ? 'bg-secondary-500/10 text-secondary-400 border border-secondary-500/20'
                          : 'bg-primary-600/10 text-primary-400 border border-primary-600/20'
                      }`}
                    >
                      {item.type}
                    </span>

                    <p className="text-xs text-dark-500 mb-2 font-medium">{item.period}</p>

                    <h3 className="text-lg font-bold text-white group-hover:text-primary-400 transition-colors mb-1">
                      {item.title}
                    </h3>

                    <p className="text-sm text-secondary-400 font-medium mb-3">{item.organization}</p>

                    <p className="text-sm text-dark-400 leading-relaxed">{item.description}</p>

                    {item.current && (
                      <span className="inline-flex items-center gap-1.5 mt-3 text-xs text-green-400 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                        Current
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
