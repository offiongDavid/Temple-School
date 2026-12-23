import { Link, useLocation } from 'react-router-dom'
import { BookOpen, Calculator, Award, BookCheck, Brain, Users } from 'lucide-react'
import Stats from '../../../../components/shared/Stats'
import Affiliates from '../../../../components/shared/Affiliates'
import VisitBanner from '../../../../components/shared/VisitBanner'

const navLinks = [
  { name: 'Creche', path: '/learning/early-years/creche' },
  { name: 'Pre School 1', path: '/learning/early-years/pre-school-1' },
  { name: 'Pre School 2', path: '/learning/early-years/pre-school-2' },
  { name: 'Reception', path: '/learning/early-years/reception' },
  { name: 'Admissions', path: '/learning/early-years/admission' },
  { name: 'Curriculum', path: '/learning/early-years/curriculum' },
  { name: 'Apply Online', path: '/learning/early-years/apply', isApply: true },
]

export default function Reception() {
  const location = useLocation()

  return (
    <div className="bg-white">
      <section
        className="relative py-10 md:py-30 overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('https://www.templeschoolng.com/wp-content/uploads/2026/05/5.png')" }}
      >
        <div className="absolute inset-0 bg-[#0A1F44]/65" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15),transparent_65%)]" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-semibold text-white mb-4">Reception</h1>
          <div className="h-1 w-16 bg-[#D4AF37] mx-auto" />
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#F8F6F1] py-20 sm:py-24">
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="uppercase tracking-[0.3em] text-xs text-[#D4AF37] mb-4 font-medium">Early Years Foundation Stage</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A1F44] leading-tight">
              Confident Learners <br className="hidden sm:block" />Ready For School
            </h2>
            <div className="w-20 h-[3px] bg-[#D4AF37] mx-auto mt-6 rounded-full" />
            <p className="mt-6 text-[#0A1F44]/75 leading-8">
              Reception is a vital stage where children strengthen their academic foundations, independence, confidence, and readiness for primary school through engaging and structured learning experiences.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24">
            <div className="relative">
              <div className="overflow-hidden rounded-3xl shadow-xl">
                <img
                  src="https://www.templeschoolng.com/wp-content/uploads/2026/05/IMG_0512_1-scaled.jpg"
                  alt="Temple School Reception"
                  className="w-full h-[420px] sm:h-[520px] object-cover"
                />
              </div>
              <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-md rounded-2xl px-5 py-4 shadow-lg max-w-[240px]">
                <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] mb-2">Reception Learning</p>
                <p className="text-sm leading-6 text-[#0A1F44] font-medium">Encouraging curiosity, confidence, and independence every day.</p>
              </div>
            </div>

            <div>
              <div className="inline-flex items-center gap-2 bg-[#0A1F44]/5 border border-[#0A1F44]/10 px-4 py-2 rounded-full mb-6">
                <div className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                <span className="text-sm text-[#0A1F44] font-medium">Structured & Engaging Learning</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#0A1F44] leading-tight mb-6">
                A Day In <span className="text-[#D4AF37]">Reception</span>
              </h3>
              <p className="text-[#0A1F44]/75 leading-8 mb-10">
                Children enjoy a balanced daily routine that combines focused lessons, independent learning, collaborative activities, and creative exploration. Every experience is designed to strengthen confidence and prepare pupils for Year 1.
              </p>

              <div className="space-y-5">
                {[
                  { icon: BookOpen, title: 'Literacy Development', desc: 'Building reading fluency, comprehension, and structured writing skills.' },
                  { icon: Calculator, title: 'Numeracy & Reasoning', desc: 'Strengthening number work, reasoning, and early problem-solving skills.' },
                  { icon: Award, title: 'Confidence & Independence', desc: 'Encouraging responsibility, teamwork, and confident learning habits.' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 bg-white border border-gray-100 rounded-2xl p-5">
                    <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#D4AF37]/10 shrink-0">
                      <item.icon className="w-5 h-5 text-[#0A1F44]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#0A1F44] mb-1">{item.title}</h4>
                      <p className="text-sm text-[#0A1F44]/70">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-24">
            {[
              { icon: BookCheck, title: 'Strong Literacy', desc: 'Developing confident reading, communication, and structured writing abilities.' },
              { icon: Brain, title: 'Critical Thinking', desc: 'Encouraging reasoning, creativity, questioning, and independent thinking.' },
              { icon: Users, title: 'Social Confidence', desc: 'Building teamwork, leadership, positive relationships, and classroom confidence.' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
                <div className="w-14 h-14 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center mb-6">
                  <item.icon className="w-6 h-6 text-[#0A1F44]" />
                </div>
                <h4 className="text-xl font-semibold text-[#0A1F44] mb-3">{item.title}</h4>
                <p className="text-sm text-[#0A1F44]/70 leading-7">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-24">
            {[
              'https://www.templeschoolng.com/wp-content/uploads/2026/05/IMG_7584-scaled.jpg',
              'https://images.unsplash.com/photo-1529390079861-591de354faf5',
              'https://images.unsplash.com/photo-1516627145497-ae6968895b74',
            ].map((src, i) => (
              <div key={i} className="overflow-hidden rounded-3xl shadow-lg">
                <img src={src} alt="" className="w-full h-[260px] object-cover" />
              </div>
            ))}
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-[#0A1F44] px-8 sm:px-12 py-14 text-center text-white">
            <p className="uppercase tracking-[0.25em] text-xs text-[#D4AF37] mb-4">Next Step</p>
            <h3 className="text-2xl sm:text-3xl font-bold mb-5">Ready For Year 1</h3>
            <p className="text-white/80 leading-8 max-w-3xl mx-auto">
              By the end of Reception, children become confident and capable learners with strong academic foundations, independence, and a lasting love for learning.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mt-20">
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
        </div>
      </section>

      <Stats />
      <Affiliates />
      <VisitBanner />
    </div>
  )
}