import { Link, useLocation } from 'react-router-dom'
import { BookOpenCheck, RefreshCw, Brain, Waves, Shield, Footprints, Theater, UsersRound } from 'lucide-react'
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

export default function Year5() {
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
          <h1 className="text-4xl md:text-6xl font-semibold text-white mb-4">Year 5 Learning Journey</h1>
          <div className="h-1 w-16 bg-[#D4AF37] mx-auto" />
        </div>
      </section>

      <section className="relative py-28 px-6 bg-[#F8F6F1]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#D4AF37]/10 text-[#0A1F44] text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37]" /> Upper Primary
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-[#0A1F44] leading-tight mb-7">
              Welcome to <span className="text-[#D4AF37]">Year Five</span>
            </h1>
            <p className="text-lg text-[#0A1F44]/75 leading-relaxed mb-6">
              Year Five strengthens leadership, creativity and independent learning as pupils prepare for more advanced academic challenges.
            </p>
            <p className="text-[#0A1F44]/75 leading-relaxed mb-8">
              Learners continue building confidence through engaging classroom experiences, collaborative projects and practical exploration.
            </p>
            <div className="grid grid-cols-2 gap-5">
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <h3 className="text-3xl font-bold text-[#0A1F44] mb-1">9–11</h3>
                <p className="text-sm text-[#0A1F44]/60">Typical learner age</p>
              </div>
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <h3 className="text-3xl font-bold text-[#0A1F44] mb-1">100%</h3>
                <p className="text-sm text-[#0A1F44]/60">Leadership-focused learning</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-xl">
              <img src="https://www.templeschoolng.com/wp-content/uploads/2026/05/DSC_4839-scaled.jpg" alt="Year 5" className="w-full h-[520px] object-cover" />
            </div>
            <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-xl max-w-[240px]">
              <h3 className="text-[#0A1F44] font-semibold mb-1">Future Leaders</h3>
              <p className="text-sm text-[#0A1F44]/70">Building confidence, resilience and leadership through meaningful learning.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-28 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#D4AF37]/10 text-[#0A1F44] text-sm font-medium mb-5">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37]" /> Academic Excellence
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0A1F44] mb-6">Dynamic & Blended Curriculum</h2>
            <p className="text-[#0A1F44]/75">Our curriculum combines global standards with engaging learning experiences that inspire curiosity and innovation.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: BookOpenCheck, title: 'Blended Learning', desc: 'English National Curriculum, Nigerian Curriculum and Cambridge Curriculum are thoughtfully integrated.' },
              { icon: RefreshCw, title: 'Reviewed Regularly', desc: 'Learning content evolves continuously to reflect current local and global developments.' },
              { icon: Brain, title: 'Differentiated Learning', desc: 'Research, projects, practical work and collaborative activities support every learner’s growth.' },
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
            <img src="https://www.templeschoolng.com/wp-content/uploads/2026/05/DSC_9689-scaled.jpg" alt="" className="w-full h-[500px] object-cover" />
          </div>
          <div>
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#D4AF37]/10 text-[#0A1F44] text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37]" /> Experiential Learning
            </span>
            <h2 className="text-4xl font-bold text-[#0A1F44] leading-tight mb-6">Learning Beyond The Classroom</h2>
            <p className="text-lg text-[#0A1F44]/75 leading-relaxed mb-6">Educational experiences extend beyond the classroom through field trips, practical exploration and collaborative learning.</p>
            <p className="text-[#0A1F44]/75 leading-relaxed">These activities encourage creativity, problem-solving and deeper understanding of classroom concepts.</p>
          </div>
        </div>
      </section>

      <section className="py-28 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#D4AF37]/10 text-[#0A1F44] text-sm font-medium mb-5">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37]" /> Co-Curricular Activities
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0A1F44] mb-6">Developing Talents & Confidence</h2>
            <p className="text-[#0A1F44]/75">Learners discover and develop unique talents through sports, creative arts and leadership opportunities.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Waves, title: 'Swimming' },
              { icon: Shield, title: 'Taekwondo' },
              { icon: Footprints, title: 'Contemporary Dance' },
            ].map((item, i) => (
              <div key={i} className="bg-[#F8F6F1] rounded-3xl p-8 text-center">
                <item.icon className="w-8 h-8 text-[#0A1F44] mx-auto mb-5" />
                <h3 className="font-semibold text-[#0A1F44] text-lg">{item.title}</h3>
              </div>
            ))}
          </div>
          <p className="text-center text-[#0A1F44]/70 leading-relaxed max-w-4xl mx-auto mt-12">
            Year 5 learners consistently excel in competitions within and outside the school through dedication, resilience and teamwork.
          </p>
        </div>
      </section>

      <section className="py-28 px-6 bg-[#F8F6F1]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
          <div className="bg-white p-10 rounded-3xl shadow-sm">
            <Theater className="w-8 h-8 text-[#D4AF37] mb-6" />
            <h3 className="text-2xl font-bold text-[#0A1F44] mb-5">Assemblies & Performances</h3>
            <p className="text-[#0A1F44]/70">Learners participate in inspiring drama productions and dance presentations centred around the school’s core values.</p>
          </div>
          <div className="bg-white p-10 rounded-3xl shadow-sm">
            <UsersRound className="w-8 h-8 text-[#D4AF37] mb-6" />
            <h3 className="text-2xl font-bold text-[#0A1F44] mb-5">Strong Parent Partnership</h3>
            <p className="text-[#0A1F44]/70">Parents actively support school programmes, discussion days and celebrations to strengthen learner success.</p>
          </div>
        </div>
      </section>

      <section className="py-28 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#D4AF37]/10 text-[#0A1F44] text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-[#D4AF37]" /> A Typical Year 5 Experience
          </span>
          <h2 className="text-4xl font-bold text-[#0A1F44] mb-8">Growth, Leadership & Achievement</h2>
          <p className="text-[#0A1F44]/75 leading-relaxed mb-5">Every day in Year Five is filled with engaging opportunities to learn, lead and discover new possibilities.</p>
          <p className="text-[#0A1F44]/75 leading-relaxed mb-5">Learners are encouraged to work collaboratively, think creatively and approach challenges with confidence.</p>
          <p className="text-[#0A1F44]/75 leading-relaxed">Strong team spirit, excellent behaviour and academic success continue to define the Year 5 experience.</p>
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

      <section className="py-24 px-6 bg-[#0A1F44] text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-5">Welcome to Year Five</h2>
          <p className="text-white/80 leading-relaxed mb-8">Empowering learners to lead confidently, think creatively and strive for excellence every day.</p>
          <Link to="/learning/primary/apply" className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#D4AF37] text-[#0A1F44] font-medium hover:bg-[#D4AF37]/90 transition">
            Apply Online
          </Link>
        </div>
      </section>

      <Stats />
      <Affiliates />
      <VisitBanner />
    </div>
  )
}