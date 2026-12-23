import { Link } from 'react-router-dom'
import { Sparkles, ShieldCheck, Brain, Puzzle, HeartHandshake, BookOpen } from 'lucide-react'
import Stats from '../../../components/shared/Stats'
import Affiliates from '../../../components/shared/Affiliates'
import VisitBanner from '../../../components/shared/VisitBanner'

export default function EarlyYears() {
  return (
    <div className="bg-white">
      {/* ========== HERO ========== */}
      <section className="relative bg-[#F8F6F1] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-20 md:py-28">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-semibold tracking-[0.2em] uppercase mb-6">
                Welcome To Temple School
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-[#0A1F44]">
                Early Years & <br />Foundation Stage
              </h1>
              <p className="mt-6 text-base sm:text-lg text-[#0A1F44]/75 leading-8 max-w-xl">
                A nurturing environment where children learn through creativity, exploration, confidence building, and joyful discovery.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <Link
                  to="/learning/early-years/apply"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#0A1F44] text-white font-medium hover:bg-[#D4AF37] hover:text-[#0A1F44] transition"
                >
                  Apply Online
                </Link>
                <Link
                  to="/learning/early-years/admission"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-[#0A1F44]/20 bg-white text-[#0A1F44] font-medium hover:bg-[#0A1F44] hover:text-white transition"
                >
                  Admissions
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="relative overflow-hidden rounded-3xl shadow-xl">
                <video autoPlay muted loop playsInline className="w-full h-[420px] sm:h-[520px] object-cover">
                  <source
                    src="https://ik.imagekit.io/ddusctmqi/At%20Temple%20Schools%20EYFS%20Section,%20we%20believe%20that%20every%20child%20is%20worthy%20and%20capable%20of%20greatness..mp4"
                    type="video/mp4"
                  />
                </video>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== INTRO ========== */}
      <section className="relative bg-[#F8F6F1] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div className="relative overflow-hidden rounded-3xl shadow-xl">
              <img
                src="https://www.templeschoolng.com/wp-content/uploads/2026/04/Joel-Nwaoha-1-scaled.jpg"
                alt="Early Years"
                className="w-full h-[350px] sm:h-[450px] lg:h-[550px] object-cover"
              />
            </div>

            <div>
              <p className="uppercase tracking-[0.25em] text-xs font-semibold text-[#D4AF37] mb-4">
                Early Learning Experience
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0A1F44] leading-tight mb-6">
                A Joyful Start <br />to Lifelong Learning
              </h2>
              <p className="text-[#0A1F44]/75 leading-8 mb-8">
                Our Early Years Foundation Stage nurtures curiosity, confidence, and independence through a balanced blend of structured learning and creative play.
              </p>

              <div className="space-y-5">
                {[
                  { icon: Sparkles, title: 'Play-Based Learning', desc: 'Creative exploration designed to inspire imagination and discovery.' },
                  { icon: ShieldCheck, title: 'Safe & Nurturing Environment', desc: 'Every child grows in a calm, secure, and supportive atmosphere.' },
                  { icon: Brain, title: 'Cognitive Development', desc: 'Encouraging independent thinking and emotional growth.' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-5 bg-white/70 rounded-2xl">
                    <item.icon className="w-5 h-5 text-[#D4AF37] mt-1 shrink-0" />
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
          <div className="grid md:grid-cols-3 gap-6 mt-20">
            {[
              { icon: Puzzle, title: 'Play-Based Learning', desc: 'Encouraging creativity and curiosity through guided exploration.' },
              { icon: HeartHandshake, title: 'Supportive Care', desc: 'Building strong emotional connections and confidence.' },
              { icon: BookOpen, title: 'Strong Foundations', desc: 'Preparing children for future academic success.' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-3xl p-8 shadow-sm hover:-translate-y-1 transition">
                <div className="w-14 h-14 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center mb-5">
                  <item.icon className="w-6 h-6 text-[#0A1F44]" />
                </div>
                <h3 className="text-xl font-semibold text-[#0A1F44] mb-3">{item.title}</h3>
                <p className="text-[#0A1F44]/70 leading-7">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mt-20">
            <Link to="/learning/early-years/creche" className="px-6 py-3 rounded-full border border-[#0A1F44]/20 text-[#0A1F44] hover:bg-[#0A1F44] hover:text-white transition">
              Creche
            </Link>
            <Link to="/learning/early-years/pre-school-1" className="px-6 py-3 rounded-full border border-[#0A1F44]/20 text-[#0A1F44] hover:bg-[#0A1F44] hover:text-white transition">
              Pre School 1
            </Link>
            <Link to="/learning/early-years/pre-school-2" className="px-6 py-3 rounded-full border border-[#0A1F44]/20 text-[#0A1F44] hover:bg-[#0A1F44] hover:text-white transition">
              Pre School 2
            </Link>
            <Link to="/learning/early-years/reception" className="px-6 py-3 rounded-full border border-[#0A1F44]/20 text-[#0A1F44] hover:bg-[#0A1F44] hover:text-white transition">
              Reception
            </Link>
            <Link to="/learning/early-years/curriculum" className="px-6 py-3 rounded-full border border-[#0A1F44]/20 text-[#0A1F44] hover:bg-[#0A1F44] hover:text-white transition">
              Curriculum
            </Link>
            <Link to="/learning/early-years/apply" className="px-6 py-3 rounded-full bg-[#D4AF37] text-[#0A1F44] font-semibold hover:bg-[#D4AF37]/90 transition">
              Apply Online
            </Link>
          </div>
        </div>
      </section>

      <Stats />
      <Affiliates />
      <VisitBanner />
    </div>
  )
}