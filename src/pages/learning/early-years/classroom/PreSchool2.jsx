import { Link, useLocation } from 'react-router-dom'
import { BookOpenCheck, Calculator, UserCheck, PenTool, Target } from 'lucide-react'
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

export default function PreSchool2() {
  const location = useLocation()

  return (
    <div className="bg-white">
      {/* ========== HERO BANNER ========== */}
      <section
        className="relative py-10 md:py-30 overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('https://www.templeschoolng.com/wp-content/uploads/2026/05/5.png')" }}
      >
        <div className="absolute inset-0 bg-[#0A1F44]/65" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15),transparent_65%)]" />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-semibold text-white mb-4">Pre-school 2</h1>
          <div className="h-1 w-16 bg-[#D4AF37] mx-auto" />
        </div>
      </section>

      {/* ========== MAIN CONTENT ========== */}
      <section className="relative overflow-hidden bg-[#F8F6F1] py-20 sm:py-24">
        <div className="relative max-w-7xl mx-auto px-6">
          {/* Intro */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="uppercase tracking-[0.3em] text-xs text-[#D4AF37] mb-4 font-medium">Early Years Learning</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A1F44] leading-tight">
              Strengthening Skills <br className="hidden sm:block" />For School Readiness
            </h2>
            <div className="w-20 h-[3px] bg-[#D4AF37] mx-auto mt-6 rounded-full" />
            <p className="mt-6 text-[#0A1F44]/75 leading-8">
              In Pre-School 2, children build on their early foundations through more structured learning experiences designed to improve literacy, numeracy, confidence, and independence.
            </p>
          </div>

          {/* Hero Split */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24">
            <div className="relative">
              <div className="overflow-hidden rounded-3xl shadow-xl">
                <img
                  src="https://www.templeschoolng.com/wp-content/uploads/2026/05/P9730677-1-scaled.jpg"
                  alt="Temple School Pre School 2"
                  className="w-full h-[420px] sm:h-[520px] object-cover"
                />
              </div>
              <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-md rounded-2xl px-5 py-4 shadow-lg max-w-[240px]">
                <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] mb-2">Daily Growth</p>
                <p className="text-sm leading-6 text-[#0A1F44] font-medium">
                  Building stronger communication, thinking, and independent learning skills.
                </p>
              </div>
            </div>

            <div>
              <div className="inline-flex items-center gap-2 bg-[#0A1F44]/5 border border-[#0A1F44]/10 px-4 py-2 rounded-full mb-6">
                <div className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                <span className="text-sm text-[#0A1F44] font-medium">Structured Learning Through Play</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#0A1F44] leading-tight mb-6">
                A Day in <span className="text-[#D4AF37]">Pre-School 2</span>
              </h3>
              <p className="text-[#0A1F44]/75 leading-8 mb-10">
                Daily activities combine guided lessons with interactive exploration. Children improve concentration, confidence, and communication while learning through engaging classroom experiences.
              </p>

              <div className="space-y-5">
                {[
                  { icon: BookOpenCheck, title: 'Literacy Development', desc: 'Recognising letters, forming words, and building early reading confidence.' },
                  { icon: Calculator, title: 'Numeracy Skills', desc: 'Understanding numbers, counting, patterns, and simple problem-solving.' },
                  { icon: UserCheck, title: 'Independence & Confidence', desc: 'Encouraging focus, self-expression, responsibility, and personal growth.' },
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

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-24">
            {[
              { icon: PenTool, title: 'Writing Skills', desc: 'Developing pencil control, handwriting confidence, and early sentence formation.' },
              { icon: Calculator, title: 'Numeracy Skills', desc: 'Learning patterns, counting, sequencing, and early mathematical thinking.' },
              { icon: Target, title: 'Focus & Independence', desc: 'Encouraging responsibility, concentration, and classroom confidence.' },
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

          {/* Image Strip */}
          <div className="grid md:grid-cols-3 gap-6 mb-24">
            {[
              'https://www.templeschoolng.com/wp-content/uploads/2026/05/DSC_9688-min-scaled-1.jpg',
              'https://www.templeschoolng.com/wp-content/uploads/2026/05/DSC_7356-scaled.jpg',
              'https://www.templeschoolng.com/wp-content/uploads/2026/05/DSC_9803-min-scaled-1.jpg',
            ].map((src, i) => (
              <div key={i} className="overflow-hidden rounded-3xl shadow-lg">
                <img src={src} alt="" className="w-full h-[260px] object-cover" />
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="relative overflow-hidden rounded-3xl bg-[#0A1F44] px-8 sm:px-12 py-14 text-center text-white">
            <p className="uppercase tracking-[0.25em] text-xs text-[#D4AF37] mb-4">Next Stage</p>
            <h3 className="text-2xl sm:text-3xl font-bold mb-5">Ready For Reception</h3>
            <p className="text-white/80 leading-8 max-w-3xl mx-auto">
              By the end of Pre-School 2, children become confident, independent learners who are academically, emotionally, and socially prepared for Reception.
            </p>
          </div>

          {/* Navigation */}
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