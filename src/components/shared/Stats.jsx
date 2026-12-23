import { useEffect, useRef, useState } from 'react'
import { Calendar, Building2, Users, GraduationCap, Smile } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { icon: Calendar, value: 2004, label: 'Established', suffix: '', color: 'text-[#0B1C39]' },
  { icon: Building2, value: 5, label: 'Schools', suffix: '', color: 'text-[#0B1C39]' },
  { icon: Users, value: 8000, label: 'Enrolment', suffix: '+', color: 'text-[#0B1C39]' },
  { icon: GraduationCap, value: 99, label: 'Pass Rate', suffix: '%', color: 'text-[#0B1C39]' },
  { icon: Smile, value: 100, label: 'Parent Satisfaction', suffix: '%', color: 'text-[#D48821]' },
]

function Counter({ end, duration = 2, suffix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      onEnter: () => {
        if (hasAnimated.current) return
        hasAnimated.current = true

        gsap.to({ val: 0 }, {
          val: end,
          duration,
          ease: 'power2.out',
          onUpdate: function () {
            setCount(Math.floor(this.targets()[0].val))
          },
        })
      },
    })

    return () => trigger.kill()
  }, [end, duration])

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  )
}

export default function Stats() {
  return (
    <section className="relative py-16 sm:py-20 md:py-24 bg-[#F8F6F1] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-3 h-3 bg-[#D4AF37]/30 rounded-full animate-float" />
        <div className="absolute top-1/3 right-20 w-2 h-2 bg-[#0B1C39]/20 rounded-full animate-float-slow" />
        <div className="absolute bottom-20 left-1/4 w-4 h-4 bg-[#D4AF37]/20 rounded-full animate-float-delay" />
        <div className="absolute bottom-10 right-10 w-3 h-3 bg-[#004A7C]/20 rounded-full animate-float" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[#0B1C39] mb-3">
          Our Legacy in Numbers
        </h2>
        <p className="text-sm sm:text-base md:text-lg text-gray-600 mb-10 md:mb-14 max-w-xl mx-auto leading-7">
          Building excellence since 2004 with pride, discipline, and innovation.
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6 md:gap-8">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="bg-white/70 backdrop-blur-md rounded-2xl p-5 sm:p-6 shadow-sm text-center min-h-[180px] flex flex-col justify-center"
            >
              <stat.icon className="w-6 h-6 mx-auto text-[#0B1C39] mb-3" />
              <h3 className={`text-3xl sm:text-4xl md:text-5xl font-bold leading-none ${stat.color}`}>
                <Counter end={stat.value} suffix={stat.suffix} />
              </h3>
              <p className="text-gray-600 mt-3 text-xs sm:text-sm md:text-base font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 md:mt-14 flex justify-center">
          <div className="backdrop-blur-md bg-white/30 border border-white/20 shadow-[0_8px_30px_rgba(0,0,0,0.08)] px-5 py-4 rounded-2xl">
            <p className="text-base sm:text-lg md:text-xl font-semibold text-[#0B1C39] leading-relaxed">
              Excellence built over <span className="text-[#D48821]">two decades</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}