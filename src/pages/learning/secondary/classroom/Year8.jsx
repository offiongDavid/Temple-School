import { Link, useLocation } from 'react-router-dom'
import { BookOpen, UsersRound, Medal, GraduationCap, Theater, Trophy } from 'lucide-react'
import Stats from '../../../../components/shared/Stats'
import Affiliates from '../../../../components/shared/Affiliates'
import VisitBanner from '../../../../components/shared/VisitBanner'

const navLinks = [
  { name: 'Year 8', path: '/learning/secondary/year-8' },
  { name: 'Year 9', path: '/learning/secondary/year-9' },
  { name: 'Year 10', path: '/learning/secondary/year-10' },
  { name: 'Year 11', path: '/learning/secondary/year-11' },
  { name: 'Secondary Clubs', path: '/learning/secondary/clubs' },
  { name: 'Admissions', path: '/learning/secondary/admission' },
  { name: 'Curriculum', path: '/learning/secondary/curriculum' },
  { name: 'Apply Online', path: '/learning/secondary/apply', isApply: true },
]

export default function Year8() {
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
          <h1 className="text-4xl md:text-6xl font-semibold text-white mb-4">Year 8</h1>
          <div className="h-1 w-16 bg-[#D4AF37] mx-auto" />
        </div>
      </section>

      <section className="bg-[#F8F6F1] py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-semibold text-[#0A1F44] mb-4">Secondary Year 8</h3>
              <p className="text-[#0A1F44]/75 leading-relaxed mb-6">
                Year 8 is the intermediate class in Key Stage 3. At this stage, students are expected to have fully integrated into secondary school life and are now further challenged to expand their academic horizons into more complex areas of learning.
              </p>
              <p className="text-[#0A1F44]/75 leading-relaxed mb-6">
                Temple Secondary School Year 8 students continue to develop academically, socially and personally through a rich curriculum and a wide variety of extracurricular experiences.
              </p>
              <div className="space-y-4">
                {[
                  { icon: BookOpen, text: 'Broad academic curriculum across sciences, humanities, arts and languages' },
                  { icon: UsersRound, text: 'Greater integration into secondary school life and student leadership' },
                  { icon: Medal, text: 'Local and international competitions with opportunities for representation' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <item.icon className="w-5 h-5 text-[#0A1F44] mt-1" />
                    <p className="text-sm text-[#0A1F44]/70">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl shadow-md">
              <img src="https://www.templeschoolng.com/wp-content/uploads/2026/05/DSC_2986-scaled.jpg" alt="Year 8" className="w-full h-[420px] object-cover" />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-20">
            {[
              { icon: GraduationCap, title: 'Academic Growth', desc: 'Students study English, Mathematics, Science, Humanities, Civic Education, ICT, French, Yoruba, Geography, History and more.' },
              { icon: Theater, title: 'Creative Expression', desc: 'Performance arts are embedded within the curriculum, helping students develop theatrical, artistic and musical confidence.' },
              { icon: Trophy, title: 'Sports Excellence', desc: 'Outstanding athletes in Years 7 and 8 may attend the annual COBIS Secondary Games hosted in different countries each year.' },
            ].map((item, i) => (
              <div key={i} className="bg-white p-7 rounded-2xl shadow-sm">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#D4AF37]/10 mb-4">
                  <item.icon className="w-5 h-5 text-[#0A1F44]" />
                </div>
                <h4 className="text-[#0A1F44] font-semibold mb-3">{item.title}</h4>
                <p className="text-sm text-[#0A1F44]/70">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-white mt-20 rounded-2xl p-8 shadow-sm">
            <h3 className="text-xl font-semibold text-[#0A1F44] mb-6">Year 8 Curriculum</h3>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm text-[#0A1F44]/70">
              {['English', 'Mathematics', 'Science', 'Humanities', 'Civic Education', 'Home Economics', 'Design Technology', 'ICT', 'Yoruba', 'History', 'Geography', 'Fine Art', 'Music', 'French', 'Physical Education', 'PSHE'].map((subject) => (
                <div key={subject}>{subject}</div>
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