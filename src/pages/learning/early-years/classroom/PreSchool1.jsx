import { Link, useLocation } from 'react-router-dom'
import { Sun, Music, Users, ShieldCheck, Smile, Activity } from 'lucide-react'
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

export default function PreSchool1() {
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
          <h1 className="text-4xl md:text-6xl font-semibold text-white mb-4">Pre-school 1</h1>
          <div className="h-1 w-16 bg-[#D4AF37] mx-auto" />
        </div>
      </section>

      {/* ========== MAIN CONTENT ========== */}
      <section className="bg-[#F8F6F1] py-20 sm:py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-6">
          {/* Intro */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <p className="uppercase tracking-[0.3em] text-xs text-[#D4AF37] font-medium mb-4">Early Years</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A1F44] leading-tight mb-6">
              A Safe & Nurturing <br className="hidden sm:block" />First Step
            </h2>
            <p className="text-[#0A1F44]/75 leading-8">
              Our Pre-school 1 provides a warm, secure, and stimulating environment where young children continue their early journey of discovery. We focus on building confidence, encouraging curiosity, and supporting each child’s emotional, social, and physical development through guided play and care.
            </p>
          </div>

          {/* Main Grid */}
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center mb-24">
            <div className="relative">
              <div className="relative overflow-hidden rounded-3xl shadow-xl">
                <img
                  src="https://www.templeschoolng.com/wp-content/uploads/2026/05/Teniola-Awofisayo-scaled.jpg"
                  alt="Temple School Pre-school 1"
                  className="w-full h-[420px] sm:h-[540px] object-cover"
                />
                <div className="absolute bottom-5 left-5 bg-white/95 backdrop-blur-md px-5 py-3 rounded-2xl">
                  <p className="text-sm font-semibold text-[#0A1F44]">Temple Pre-school 1</p>
                  <p className="text-xs text-[#0A1F44]/60">Safe • Warm • Supportive</p>
                </div>
              </div>
            </div>

            <div>
              <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 px-4 py-2 rounded-full mb-6">
                <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                <p className="text-xs tracking-widest uppercase text-[#0A1F44] font-semibold">Daily Experience</p>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#0A1F44] mb-6">A Day in Pre-school 1</h3>
              <p className="text-[#0A1F44]/75 leading-8 mb-10">
                Each day is thoughtfully structured to balance rest, play, and interaction. Children participate in sensory exploration, music, storytelling, and guided activities within a calm and supportive environment.
              </p>

              <div className="space-y-5">
                {[
                  { icon: Sun, title: 'Gentle Daily Routines', desc: 'Stability and comfort through carefully planned activities and care.' },
                  { icon: Music, title: 'Interactive Play', desc: 'Music, rhythm, storytelling and sensory exploration experiences.' },
                  { icon: Users, title: 'Experienced Educators', desc: 'Close attention, emotional care and nurturing support every day.' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 bg-white border border-gray-100 rounded-2xl p-5">
                    <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-[#D4AF37]/10 shrink-0">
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
          <div className="grid md:grid-cols-3 gap-7 mb-24">
            {[
              { icon: ShieldCheck, title: 'Safe Environment', desc: 'A secure and hygienic environment thoughtfully designed for comfort and peace of mind.' },
              { icon: Smile, title: 'Emotional Care', desc: 'Building confidence, trust and emotional security from the very beginning.' },
              { icon: Activity, title: 'Early Development', desc: 'Supporting sensory growth, communication and early developmental milestones.' },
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

          {/* Gallery */}
          <div className="grid md:grid-cols-3 gap-6 mb-24">
            {[
              'https://www.templeschoolng.com/wp-content/uploads/2026/04/Ahnaf-Mohammad-1-scaled.jpg',
              'https://www.templeschoolng.com/wp-content/uploads/2026/05/Tamilore-Ekundayo-scaled.jpg',
              'https://www.templeschoolng.com/wp-content/uploads/2026/05/Toriseju-Edu-scaled.jpg',
            ].map((src, i) => (
              <div key={i} className="overflow-hidden rounded-3xl">
                <img src={src} alt="" className="w-full h-[260px] object-cover" />
              </div>
            ))}
          </div>

          {/* Learning Focus */}
          <div className="relative overflow-hidden rounded-3xl bg-[#0A1F44] px-8 sm:px-12 py-14 text-center max-w-5xl mx-auto">
            <p className="uppercase tracking-[0.25em] text-xs text-[#D4AF37] mb-4">Learning Focus</p>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-5">Building Strong Foundations</h3>
            <p className="text-white/80 leading-8 max-w-3xl mx-auto">
              Learning at this stage is rooted in play, exploration, and interaction. We gently introduce early communication, coordination, and social skills that prepare children for the next stage of their educational journey.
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