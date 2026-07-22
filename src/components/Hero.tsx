import { useTypingEffect } from '../hooks/useAnimations'

const typedStrings = [
  'Frontend Developer',
  'Web Designer',
  'Responsive Design',
  'Problem Solver',
]

export default function Hero() {
  const typedText = useTypingEffect(typedStrings, 80, 40, 2000)

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* === Background Effects === */}
      <div className="absolute inset-0">
        <div className="mesh-gradient top-[-200px] left-[-200px] bg-primary-600" />
        <div className="mesh-gradient bottom-[-200px] right-[-200px] bg-secondary-500" />
        <div className="mesh-gradient top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent-400 opacity-10" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-primary-500/20 animate-float"
            style={{
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 4 + 4}s`,
            }}
          />
        ))}
      </div>

      {/* === Content === */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-sm text-dark-300 font-medium">Available for new projects</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 animate-slide-up">
          <span className="text-white block">Hi, I'm </span>
          <span className="gradient-text block mt-2">Nova</span>
        </h1>

        {/* Typing Effect */}
        <div className="h-12 flex items-center justify-center mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <span className="text-xl sm:text-2xl md:text-3xl text-dark-300 font-light">
            {typedText}
          </span>
          <span className="text-primary-400 font-light ml-1 animate-pulse">|</span>
        </div>

        {/* Description */}
        <p className="text-lg md:text-xl text-dark-400 max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up" style={{ animationDelay: '0.4s' }}>
          Computer Science student building modern, responsive websites and
          landing pages for businesses. Let's bring your ideas to life.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.6s' }}>
          <button onClick={() => scrollTo('projects')} className="btn-primary">
            <span className="flex items-center gap-2">
              View My Work
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </button>
          <button onClick={() => scrollTo('contact')} className="btn-outline">
            Get In Touch
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto mt-16 animate-fade-in" style={{ animationDelay: '0.8s' }}>
          {[
            { value: '1+', label: 'Year Experience' },
            { value: '5+', label: 'Projects Done' },
            { value: '6+', label: 'Technologies' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold gradient-text">{stat.value}</div>
              <div className="text-xs sm:text-sm text-dark-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-dark-500 flex justify-center pt-2">
          <div className="w-1.5 h-1.5 rounded-full bg-primary-400 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
