import { Link, useLocation } from 'react-router-dom'
import { BookOpen, UsersRound, Rocket } from 'lucide-react'
import Stats from '../../../../components/shared/Stats'
import Affiliates from '../../../../components/shared/Affiliates'
import VisitBanner from '../../../../components/shared/VisitBanner'

const navLinks = [
  { name: 'Year 1', path: '/learning/primary/year-1' },
  { name: 'Year 2', path: '/learning/primary/year-2' },
  { name: 'Year 3', path: '/learning/primary/year-3' },
  { name: 'Year 4', path: '/learning/primary/year-4' },
  { name: 'Year 5', path: '/learning/primary/year-5' },
  { name: 'Year 6', path: '/learning/primary/year-6' },
  { name: 'Primary Clubs', path: '/learning/primary/clubs' },
  { name: 'Admissions', path: '/learning/primary/admission' },
  { name: 'Curriculum', path: '/learning/primary/curriculum' },
  { name: 'Apply Online', path: '/learning/primary/apply', isApply: true },
]

export default function Year2() {
  const location = useLocation()

  return (
    <div className="bg-white">
      <section
        className="relative py-10 md:py-30 overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('https://www.templeschoolng.com/wp-content/uploads/2026/05/P8570653.webp')" }}
      >
        <div className="absolute inset-0 bg-[#0A1F44]/65" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15),transparent_65%)]" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-semibold text-white mb-4">Year 2 Learning Journey</h1>
          <div className="h-1 w-16 bg-[#D4AF37] mx-auto" />
        </div>
      </section>

      <section className="relative py-28 px-6 bg-[#F8F6F1]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#D4AF37]/10 text-[#0A1F44] text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37]" /> Primary Years
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-[#0A1F44] leading-tight mb-7">
              Welcome to <span className="text-[#D4AF37]">Year Two</span>
            </h1>
            <p className="text-lg text-[#0A1F44]/75 leading-relaxed mb-6">
              Year Two marks the final stage of the Infant Section at Temple School, helping learners strengthen confidence, curiosity and independence.
            </p>
            <p className="text-[#0A1F44]/75 leading-relaxed mb-8">
              Pupils continue building strong academic foundations while preparing smoothly for the next phase of their primary school journey.
            </p>
            <div className="grid grid-cols-2 gap-5">
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <h3 className="text-3xl font-bold text-[#0A1F44] mb-1">5–6</h3>
                <p className="text-sm text-[#0A1F44]/60">Typical learner age</p>
              </div>
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <h3 className="text-3xl font-bold text-[#0A1F44] mb-1">100%</h3>
                <p className="text-sm text-[#0A1F44]/60">Transition-focused support</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-xl">
              <img src="https://www.templeschoolng.com/wp-content/uploads/2026/05/DSC_9470-scaled.jpg" alt="Year 2" className="w-full h-[520px] object-cover" />
            </div>
            <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-xl max-w-[240px]">
              <h3 className="text-[#0A1F44] font-semibold mb-1">Building Independence</h3>
              <p className="text-sm text-[#0A1F44]/70">Encouraging learners to grow academically and socially with confidence.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-28 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#D4AF37]/10 text-[#0A1F44] text-sm font-medium mb-5">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37]" /> Year Overview
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0A1F44] mb-6">Growth, Confidence & Readiness</h2>
            <p className="text-[#0A1F44]/75">Year Two learners continue developing socially, emotionally and academically in a nurturing and engaging learning environment.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: BookOpen, title: 'Academic Development', desc: 'Strengthening literacy, numeracy and problem-solving skills through engaging classroom activities.' },
              { icon: UsersRound, title: 'Social Confidence', desc: 'Developing teamwork, communication and positive classroom relationships.' },
              { icon: Rocket, title: 'Transition Readiness', desc: 'Preparing learners confidently for the next stage of primary education.' },
            ].map((item, i) => (
              <div key={i} className="bg-[#F8F6F1] rounded-3xl p-8">
                <div className="w-16 h-16 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center mb-7">
                  <item.icon className="w-7 h-7 text-[#0A1F44]" />
                </div>
                <h3 className="text-2xl font-semibold text-[#0A1F44] mb-4">{item.title}</h3>
                <p className="text-[#0A1F44]/70">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 px-6 bg-[#F8F6F1]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="overflow-hidden rounded-3xl shadow-xl">
            <img src="https://www.templeschoolng.com/wp-content/uploads/2026/05/DSC_9453-scaled.jpg" alt="" className="w-full h-[500px] object-cover" />
          </div>
          <div>
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#D4AF37]/10 text-[#0A1F44] text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37]" /> Future Readiness
            </span>
            <h2 className="text-4xl font-bold text-[#0A1F44] leading-tight mb-6">Preparing For The Next Stage</h2>
            <p className="text-lg text-[#0A1F44]/75 leading-relaxed mb-6">Year Two represents an important milestone in each learner’s educational journey.</p>
            <p className="text-[#0A1F44]/75 leading-relaxed mb-8">By the end of this stage, pupils gain stronger classroom independence, improved confidence and readiness for future learning experiences.</p>
          </div>
        </div>
      </section>

      <section className="py-12 px-6 bg-white">
        <div className="flex flex-wrap justify-center gap-4">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`px-6 py-3 rounded-full text-sm font-medium transition ${
                  link.isApply
                    ? 'bg-[#D4AF37] text-[#0A1F44] hover:bg-[#D4AF37]/90'
                    : isActive
                    ? 'bg-[#0A1F44] text-white'
                    : 'border border-[#0A1F44]/20 text-[#0A1F44] hover:bg-[#0A1F44] hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            )
          })}
        </div>
      </section>

      <Stats />
      <Affiliates />
      <VisitBanner />
    </div>
  )
}