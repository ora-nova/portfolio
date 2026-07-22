import { useScrollReveal } from '../hooks/useAnimations'

export default function About() {
  const { ref } = useScrollReveal()

  const highlights = [
    { icon: '💻', label: 'Clean Code', desc: 'Well-structured & readable' },
    { icon: '📱', label: 'Responsive', desc: 'Works on all devices' },
    { icon: '🎨', label: 'Modern UI', desc: 'Sleek, professional design' },
    { icon: '⚡', label: 'Fast Loading', desc: 'Optimized performance' },
  ]

  return (
    <section id="about" className="py-20 lg:py-28 relative" aria-labelledby="about-heading">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-600/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div ref={ref} className="reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="section-heading">
          <span className="section-label">Get To Know Me</span>
          <h2 id="about-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto mt-4">
            Passionate about building beautiful, functional websites
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Profile Card */}
          <div className="relative">
            <div className="glass-card p-8 md:p-12">
              {/* Profile Image Placeholder */}
              <div className="w-full aspect-square max-w-md mx-auto rounded-2xl overflow-hidden relative mb-8">
                <div className="w-full h-full bg-gradient-to-br from-primary-600/20 via-secondary-500/20 to-accent-400/10 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary-600 to-secondary-500 flex items-center justify-center text-5xl font-bold text-white mb-4">
                      N
                    </div>
                    <p className="text-dark-300 text-sm">Nova — Frontend Developer</p>
                  </div>
                </div>
                <div className="absolute -top-3 -right-3 w-20 h-20 bg-primary-600/20 rounded-2xl blur-xl" />
                <div className="absolute -bottom-3 -left-3 w-20 h-20 bg-secondary-500/20 rounded-2xl blur-xl" />
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Experience', value: '1+ Year' },
                  { label: 'Specialization', value: 'Frontend Dev' },
                  { label: 'Education', value: 'CS Student' },
                  { label: 'Focus', value: 'Web Design' },
                ].map((item) => (
                  <div key={item.label} className="text-center p-3 rounded-xl bg-white/5">
                    <div className="text-xs text-dark-500 uppercase tracking-wider">{item.label}</div>
                    <div className="text-sm font-semibold text-white mt-1">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Text Content */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
              Frontend Web Developer & Computer Science Student
            </h3>

            <div className="space-y-4 text-dark-300 leading-relaxed">
              <p>
                I'm Nova, a frontend web developer and Computer Science student who started coding in 2025.
                I'm passionate about creating modern, responsive websites that look great and work perfectly
                on every device.
              </p>
              <p>
                I specialize in <span className="text-primary-400 font-medium">HTML</span>,
                <span className="text-primary-400 font-medium"> CSS</span>,
                <span className="text-primary-400 font-medium"> Tailwind CSS</span>,
                <span className="text-primary-400 font-medium"> JavaScript (ES6)</span>,
                <span className="text-primary-400 font-medium"> Git & GitHub</span>,
                and responsive web design. I focus on building business websites and landing pages
                that help brands grow their online presence.
              </p>
              <p>
                I've practiced by cloning popular websites like Nike, Apple, and Spotify to sharpen
                my skills. I'm eager to take on real projects and help businesses establish their
                online presence with clean, professional web design.
              </p>
            </div>

            {/* Highlight Cards */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-primary-600/30 transition-all duration-300 group"
                >
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <h4 className="text-sm font-semibold text-white group-hover:text-primary-400 transition-colors">{item.label}</h4>
                    <p className="text-xs text-dark-500 mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-8">
              <a href="#contact" className="btn-primary" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
                <span className="flex items-center gap-2">
                  Get In Touch
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
