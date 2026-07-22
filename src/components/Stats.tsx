import { useAnimatedCounter } from '../hooks/useAnimations'

interface CounterProps {
  end: number
  suffix?: string
  label: string
}

function Counter({ end, suffix = '', label }: CounterProps) {
  const { count, ref } = useAnimatedCounter(end, 2000)

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl md:text-4xl font-extrabold gradient-text">
        {count}{suffix}
      </div>
      <p className="text-sm text-dark-400 mt-1">{label}</p>
    </div>
  )
}

export default function Stats() {
  return (
    <section className="py-16 relative overflow-hidden" aria-label="Statistics">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-600/5 via-secondary-500/5 to-accent-400/5" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card p-8 lg:p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <Counter end={1} suffix="+" label="Year Experience" />
            <Counter end={6} suffix="+" label="Projects Completed" />
            <Counter end={100} suffix="%" label="Dedication" />
            <Counter end={6} suffix="+" label="Technologies" />
          </div>
        </div>
      </div>
    </section>
  )
}
