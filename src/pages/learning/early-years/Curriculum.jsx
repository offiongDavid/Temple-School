import { Link, useLocation } from 'react-router-dom'
import { HeartHandshake, Activity, MessagesSquare, BookOpenText, Calculator, Globe2, Palette, ClipboardCheck, BookMarked, Blocks, Sparkles } from 'lucide-react'
import Stats from '../../../components/shared/Stats'
import Affiliates from '../../../components/shared/Affiliates'
import VisitBanner from '../../../components/shared/VisitBanner'

const navLinks = [
  { name: 'Creche', path: '/learning/early-years/creche' },
  { name: 'Pre School 1', path: '/learning/early-years/pre-school-1' },
  { name: 'Pre School 2', path: '/learning/early-years/pre-school-2' },
  { name: 'Reception', path: '/learning/early-years/reception' },
  { name: 'Admissions', path: '/learning/early-years/admission' },
  { name: 'Curriculum', path: '/learning/early-years/curriculum' },
  { name: 'Apply Online', path: '/learning/early-years/apply', isApply: true },
]

const areas = [
  { icon: HeartHandshake, title: 'Personal, Social & Emotional Development', desc: 'Building confidence, relationships, emotional awareness, and positive social interaction.' },
  { icon: Activity, title: 'Physical Development', desc: 'Encouraging coordination, movement, healthy habits, and motor skill development.' },
  { icon: MessagesSquare, title: 'Communication & Language', desc: 'Supporting listening, speaking, understanding, and expressive communication skills.' },
  { icon: BookOpenText, title: 'Literacy', desc: 'Developing reading, storytelling, phonics, vocabulary, and writing confidence.' },
  { icon: Calculator, title: 'Mathematics', desc: 'Introducing numbers, patterns, reasoning, counting, and problem-solving skills.' },
  { icon: Globe2, title: 'Knowledge & Understanding of the World', desc: 'Helping children explore people, places, nature, technology, and their environment.' },
]

export default function Curriculum() {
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
          <h1 className="text-4xl md:text-6xl font-semibold text-white mb-4">Early Years Curriculum</h1>
          <div className="h-1 w-16 bg-[#D4AF37] mx-auto" />
        </div>
      </section>

      <section className="bg-[#F8F6F1] py-16 sm:py-20 md:py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0A1F44]/5 border border-[#0A1F44]/10 text-[#0A1F44] text-xs tracking-[0.25em] uppercase font-medium mb-5">
              Early Years Curriculum
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#0A1F44] leading-tight mb-5">
              The Seven Areas of Learning
            </h2>
            <p className="text-[#0A1F44]/75 leading-8">
              Our Early Years Foundation Stage curriculum is designed to nurture curiosity, confidence, creativity, and independence through purposeful learning experiences.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mb-20">
            {areas.map((area, i) => (
              <div key={i} className="bg-white p-7 rounded-3xl border border-gray-100 shadow-sm">
                <div className="w-14 h-14 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center mb-6">
                  <area.icon className="w-6 h-6 text-[#0A1F44]" />
                </div>
                <h3 className="text-xl font-semibold text-[#0A1F44] mb-3">{area.title}</h3>
                <p className="text-sm text-[#0A1F44]/70 leading-7">{area.desc}</p>
              </div>
            ))}
          </div>

          <div className="relative bg-[#0A1F44] rounded-3xl p-10 sm:p-14 mb-20 text-center text-white">
            <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-6">
              <Palette className="w-7 h-7 text-[#D4AF37]" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-semibold mb-5">Expressive Arts & Design</h3>
            <p className="text-white/80 leading-8 max-w-3xl mx-auto">
              Creativity is at the heart of our Early Years learning journey. Through art, music, storytelling, imaginative play, and design activities, children are encouraged to express themselves confidently and creatively.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-10">
            <div className="bg-[#F8F6F1] rounded-3xl p-8 sm:p-10">
              <span className="text-[#D4AF37] uppercase tracking-[0.25em] text-xs font-medium">Our Philosophy</span>
              <h3 className="text-3xl font-semibold text-[#0A1F44] mt-4 mb-6">Inspiring Lifelong Learners</h3>
              <p className="text-[#0A1F44]/75 leading-8">
                We believe children learn best through exploration, encouragement, and meaningful experiences. Every child is supported to grow academically, emotionally, socially, and creatively within a nurturing environment.
              </p>
            </div>

            <div className="space-y-5">
              {[
                { icon: ClipboardCheck, text: 'Assessment of developmental and learning needs is continuous throughout the school year through regular observation and guided interaction.' },
                { icon: BookMarked, text: 'Literacy, communication, and mathematical understanding are introduced from the earliest stages using structured reading schemes and engaging learning resources.' },
                { icon: Blocks, text: 'Play is a vital part of child development. Through guided and independent play, children build confidence, creativity, problem-solving, and social skills.' },
                { icon: Sparkles, text: 'Our aim is to give every child equal opportunity to discover and develop their talents while encouraging consistent growth through praise, effort, and encouragement.' },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-2xl p-7 border border-gray-100">
                  <div className="flex gap-4 items-start">
                    <div className="w-11 h-11 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-[#0A1F44]" />
                    </div>
                    <p className="text-sm text-[#0A1F44]/70 leading-8">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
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