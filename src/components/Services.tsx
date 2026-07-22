import { useScrollReveal } from '../hooks/useAnimations'

const services = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Business Websites',
    description: 'Professional, responsive websites that establish your brand\'s online presence and help you connect with customers.',
    features: ['Custom Design', 'Mobile-First', 'Fast Loading', 'SEO Ready'],
    color: 'primary',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
    title: 'Landing Pages',
    description: 'High-converting landing pages designed to capture leads, promote products, and drive business results.',
    features: ['Conversion Optimized', 'A/B Tested', 'Analytics Ready', 'Modern UI'],
    color: 'secondary',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    title: 'UI/UX Design',
    description: 'Beautiful, intuitive interfaces designed with the user in mind. Clean aesthetics meets seamless functionality.',
    features: ['Figma Prototypes', 'User Research', 'Design Systems', 'Accessibility'],
    color: 'accent',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
      </svg>
    ),
    title: 'Responsive Design',
    description: 'Pixel-perfect experiences across all devices — from mobile phones to ultra-wide desktops.',
    features: ['Mobile-First', 'Cross-Browser', 'Fluid Layouts', 'Touch Friendly'],
    color: 'primary',
  },
]

const colorMap: Record<string, { bg: string; border: string; text: string; glow: string }> = {
  primary: {
    bg: 'bg-primary-600/10',
    border: 'border-primary-600/30',
    text: 'text-primary-400',
    glow: 'group-hover:shadow-glow-primary',
  },
  secondary: {
    bg: 'bg-secondary-500/10',
    border: 'border-secondary-500/30',
    text: 'text-secondary-400',
    glow: 'group-hover:shadow-glow-secondary',
  },
  accent: {
    bg: 'bg-accent-400/10',
    border: 'border-accent-400/30',
    text: 'text-accent-400',
    glow: 'group-hover:shadow-glow-accent',
  },
}

export default function Services() {
  const { ref } = useScrollReveal()

  return (
    <section id="services" className="py-20 lg:py-28 relative" aria-labelledby="services-heading">
      <div ref={ref} className="reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="section-heading">
          <span className="section-label">What I Offer</span>
          <h2 id="services-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            My <span className="gradient-text">Services</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto mt-4">
            Professional web development services tailored to your business needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const colors = colorMap[service.color]
            return (
              <div
                key={service.title}
                className={`glass-card p-6 lg:p-8 group hover:border-opacity-50 transition-all duration-500 hover:-translate-y-2 ${colors.glow}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl ${colors.bg} border ${colors.border} flex items-center justify-center ${colors.text} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-primary-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-dark-400 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2">
                  {service.features.map((f) => (
                    <span
                      key={f}
                      className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-dark-400"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
   