import { useScrollReveal } from '../hooks/useAnimations'

interface Skill {
  name: string
  level: number
  icon: string
}

const skillCategories = [
  {
    title: 'Languages & Markup',
    skills: [
      { name: 'HTML5', level: 85, icon: '🌐' },
      { name: 'CSS3 / SCSS', level: 80, icon: '🎨' },
      { name: 'JavaScript (ES6)', level: 70, icon: '⚡' },
    ] as Skill[],
  },
  {
    title: 'Styling & Frameworks',
    skills: [
      { name: 'Tailwind CSS', level: 85, icon: '💨' },
      { name: 'Git & GitHub', level: 75, icon: '🔀' },
      { name: 'VS Code', level: 80, icon: '💻' },
    ] as Skill[],
  },
  {
    title: 'Design & Tools',
    skills: [
      { name: 'Figma', level: 55, icon: '🎨' },
      { name: 'Chrome DevTools', level: 70, icon: '🔧' },
      { name: 'Responsive Design', level: 80, icon: '📱' },
    ] as Skill[],
  },
]

function SkillBar({ skill, delay }: { skill: Skill; delay: number }) {
  return (
    <div className="group">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-lg">{skill.icon}</span>
          <span className="text-sm font-medium text-white">{skill.name}</span>
        </div>
        <span className="text-xs font-semibold text-primary-400">{skill.level}%</span>
      </div>
      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
        <div
          className="skill-progress-bar"
          style={{
            width: `${skill.level}%`,
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const { ref, isVisible } = useScrollReveal(0.1)

  return (
    <section id="skills" className="py-20 lg:py-28 relative" aria-labelledby="skills-heading">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-950/5 to-transparent pointer-events-none" />

      <div ref={ref} className="reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="section-heading">
          <span className="section-label">What I Know</span>
          <h2 id="skills-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto mt-4">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, catIndex) => (
            <div
              key={category.title}
              className="glass-card p-8 hover:border-primary-600/30 transition-all duration-500 group"
            >
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-primary-600/20 flex items-center justify-center text-primary-400 text-sm font-bold">
                  {catIndex + 1}
                </span>
                {category.title}
              </h3>

              <div className="space-y-5">
                {category.skills.map((skill, i) => (
                  <SkillBar
                    key={skill.name}
                    skill={skill}
                    delay={isVisible ? catIndex * 200 + i * 100 : 0}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skill Tags */}
        <div className="mt-12 text-center">
          <p className="text-dark-500 text-sm mb-4 uppercase tracking-widest">Also familiar with</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Responsive Design', 'Mobile-First Design', 'Cross-browser Testing', 'Clean Code Practices', 'SEO Basics'].map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-dark-300 hover:border-primary-600/50 hover:text-primary-400 transition-all duration-300 cursor-default"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
