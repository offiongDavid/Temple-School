import { Link, useLocation } from 'react-router-dom'
import { BookOpen, Globe2, Lightbulb, Shield, Music4, Waves, Footprints, Flag, Puzzle, Mic2, MapPinned } from 'lucide-react'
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

export default function Year3() {
  const location = useLocation()

  return (
    <div className="bg-white">
      {/* Banner */}
      <section
        className="relative py-10 md:py-30 overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('https://www.templeschoolng.com/wp-content/uploads/2026/05/P8570653.webp')" }}
      >
        <div className="absolute inset-0 bg-[#0A1F44]/65" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15),transparent_65%)]" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-semibold text-white mb-4">Year 3 Learning Journey</h1>
          <div className="h-1 w-16 bg-[#D4AF37] mx-auto" />
        </div>
      </section>

      {/* Hero */}
      <section className="relative py-28 px-6 bg-[#F8F6F1]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#D4AF37]/10 text-[#0A1F44] text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37]" /> Upper Primary
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-[#0A1F44] leading-tight mb-7">
              Welcome to <span className="text-[#D4AF37]">Year Three</span>
            </h1>
            <p className="text-lg text-[#0A1F44]/75 leading-relaxed mb-6">
              Year Three marks the beginning of the Upper Primary phase, where learners begin exploring deeper academic understanding, creativity and independent learning.
            </p>
            <p className="text-[#0A1F44]/75 leading-relaxed mb-8">
              Pupils are encouraged to think critically, collaborate confidently and apply classroom learning to real-life experiences.
            </p>
            <div className="grid grid-cols-2 gap-5">
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <h3 className="text-3xl font-bold text-[#0A1F44] mb-1">7–8</h3>
                <p className="text-sm text-[#0A1F44]/60">Typical learner age</p>
              </div>
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <h3 className="text-3xl font-bold text-[#0A1F44] mb-1">10+</h3>
                <p className="text-sm text-[#0A1F44]/60">Subjects explored</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-xl">
              <img src="https://www.templeschoolng.com/wp-content/uploads/2026/05/DSC_9458-scaled.jpg" alt="Year 3" className="w-full h-[520px] object-cover" />
            </div>
            <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-xl max-w-[240px]">
              <h3 className="text-[#0A1F44] font-semibold mb-1">Independent Learning</h3>
              <p className="text-sm text-[#0A1F44]/70">Encouraging pupils to think creatively, solve problems and grow confidently.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Overview */}
      <section className="py-28 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#D4AF37]/10 text-[#0A1F44] text-sm font-medium mb-5">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37]" /> Academic Programme
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0A1F44] mb-6">Broad & Balanced Curriculum</h2>
            <p className="text-[#0A1F44]/75">Year Three learners experience a curriculum designed to develop academic excellence, creativity and global awareness.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: BookOpen, title: 'Core Subjects', desc: 'Building strong foundations in English, Mathematics and Science through engaging classroom learning.' },
              { icon: Globe2, title: 'Wider Learning', desc: 'Subjects including History, Geography, ICT, French and Art broaden learners’ understanding of the world.' },
              { icon: Lightbulb, title: 'Applied Learning', desc: 'Learners apply classroom knowledge through projects, presentations and practical experiences.' },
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

      {/* Assessment */}
      <section className="py-28 px-6 bg-[#F8F6F1]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="overflow-hidden rounded-3xl shadow-xl">
            <img src="https://www.templeschoolng.com/wp-content/uploads/2026/05/IMG_9113-scaled.jpg" alt="" className="w-full h-[500px] object-cover" />
          </div>
          <div>
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#D4AF37]/10 text-[#0A1F44] text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37]" /> Assessments
            </span>
            <h2 className="text-4xl font-bold text-[#0A1F44] leading-tight mb-6">Measuring Progress & Growth</h2>
            <p className="text-lg text-[#0A1F44]/75 leading-relaxed mb-6">Assessment activities are designed to monitor academic progress while developing confidence and communication skills.</p>
            <p className="text-[#0A1F44]/75 leading-relaxed mb-8">Pupils participate in Mental Math Drills, Dictation, Projects, Oral Presentations, Spelling Bee competitions and Cambridge Progression Tests at the end of the academic year.</p>
          </div>
        </div>
      </section>

      {/* Activities */}
      <section className="py-28 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#D4AF37]/10 text-[#0A1F44] text-sm font-medium mb-5">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37]" /> Co-Curricular Activities
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0A1F44] mb-6">Beyond The Classroom</h2>
            <p className="text-[#0A1F44]/75">Learners develop confidence, creativity and teamwork through engaging activities and clubs.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: 'Taekwondo' },
              { icon: Music4, title: 'Music Instrumentals' },
              { icon: Waves, title: 'Swimming' },
              { icon: Footprints, title: 'Contemporary Dance' },
              { icon: Flag, title: 'Scout' },
              { icon: Puzzle, title: 'Clubs' },
            ].map((item, i) => (
              <div key={i} className="bg-[#F8F6F1] rounded-3xl p-8 text-center">
                <item.icon className="w-8 h-8 text-[#0A1F44] mx-auto mb-5" />
                <h3 className="font-semibold text-[#0A1F44] text-lg">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* School Life */}
      <section className="py-28 px-6 bg-[#F8F6F1]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
          <div className="bg-white p-10 rounded-3xl shadow-sm">
            <Mic2 className="w-8 h-8 text-[#D4AF37] mb-6" />
            <h3 className="text-2xl font-bold text-[#0A1F44] mb-5">Assemblies & Performances</h3>
            <p className="text-[#0A1F44]/70">Learners participate in exciting annual presentations and Broadway-style performances that build confidence, creativity and teamwork.</p>
          </div>
          <div className="bg-white p-10 rounded-3xl shadow-sm">
            <MapPinned className="w-8 h-8 text-[#D4AF37] mb-6" />
            <h3 className="text-2xl font-bold text-[#0A1F44] mb-5">Educational Field Trips</h3>
            <p className="text-[#0A1F44]/70">Termly excursions allow pupils to explore real-world environments connected to classroom learning objectives.</p>
          </div>
        </div>
      </section>

      {/* Parents & Facilities */}
      <section className="py-28 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
          <div className="bg-[#F8F6F1] rounded-3xl p-10">
            <h3 className="text-2xl font-bold text-[#0A1F44] mb-5">Parent Partnership</h3>
            <p className="text-[#0A1F44]/70">Parents and teachers work together consistently to support learner progress, wellbeing and academic success.</p>
          </div>
          <div className="bg-[#F8F6F1] rounded-3xl p-10">
            <h3 className="text-2xl font-bold text-[#0A1F44] mb-5">Modern Learning Facilities</h3>
            <p className="text-[#0A1F44]/70">Classrooms are equipped with projectors, interactive whiteboards, textbooks and modern learning resources to enhance teaching.</p>
          </div>
        </div>
      </section>

      {/* Year Difference */}
      <section className="py-28 px-6 bg-[#F8F6F1]">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#D4AF37]/10 text-[#0A1F44] text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-[#D4AF37]" /> The Year 3 Difference
          </span>
          <h2 className="text-4xl font-bold text-[#0A1F44] mb-8">A Strong Foundation For Upper Primary</h2>
          <p className="text-[#0A1F44]/75 leading-relaxed mb-5">Our Year Three teachers are passionate, experienced and committed to delivering engaging and impactful learning experiences.</p>
          <p className="text-[#0A1F44]/75 leading-relaxed mb-5">Strong collaboration between teachers, learners and parents creates a positive environment where children thrive confidently.</p>
          <p className="text-[#0A1F44]/75 leading-relaxed">Every learner is encouraged to discover strengths, build resilience and embrace new opportunities for growth.</p>
        </div>
      </section>

      {/* Navigation */}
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

      {/* CTA */}
      <section className="py-24 px-6 bg-[#0A1F44] text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-5">Welcome to Year Three</h2>
          <p className="text-white/80 leading-relaxed mb-8">A dynamic start to Upper Primary filled with exploration, creativity and meaningful learning experiences.</p>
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