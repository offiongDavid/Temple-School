import { Link, useLocation } from 'react-router-dom'
import { Target, BookCheck, HandHeart, BrainCircuit, Users, University } from 'lucide-react'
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

export default function Year11() {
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
          <h1 className="text-4xl md:text-6xl font-semibold text-white mb-4">Year 11</h1>
          <div className="h-1 w-16 bg-[#D4AF37] mx-auto" />
        </div>
      </section>

      <section className="bg-[#F8F6F1] py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-semibold text-[#0A1F44] mb-4">Secondary Year 11</h3>
              <p className="text-[#0A1F44]/75 leading-relaxed mb-6">
                Year 11 is the penultimate year in Senior Secondary School and a highly significant phase in the Temple School journey. Students are encouraged to explore their future aspirations more deeply while working intentionally toward clearly defined academic and personal goals.
              </p>
              <p className="text-[#0A1F44]/75 leading-relaxed mb-6">
                With a strong emphasis on academics, leadership and service, students undertake a demanding programme of study alongside meaningful student-led community initiatives.
              </p>
              <div className="space-y-4">
                {[
                  { icon: Target, text: 'Goal-setting, reflection and future-focused academic planning' },
                  { icon: BookCheck, text: 'Intensive preparation for International GCSE examinations' },
                  { icon: HandHeart, text: 'Community service and student-led impact projects' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <item.icon className="w-5 h-5 text-[#0A1F44] mt-1" />
                    <p className="text-sm text-[#0A1F44]/70">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl shadow-md">
              <img src="https://www.templeschoolng.com/wp-content/uploads/2026/05/YEAR-11C-GROUP-scaled.jpg" alt="Year 11" className="w-full h-[420px] object-cover" />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-20">
            {[
              { icon: BrainCircuit, title: 'Academic Focus', desc: 'Students engage in a rigorous academic programme designed to prepare them for IGCSE success and future study pathways.' },
              { icon: Users, title: 'Community Engagement', desc: 'Students participate in impactful community service projects led by student initiative and collaboration.' },
              { icon: University, title: 'Higher Education Prep', desc: 'Year 11 provides strong preparation for university aspirations and the final stage of secondary education.' },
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
            <h3 className="text-xl font-semibold text-[#0A1F44] mb-6">Examinations & Next Steps</h3>
            <p className="text-[#0A1F44]/75 leading-relaxed mb-4">
              Students sit the International General Certificate of Secondary Education (IGCSE) examinations at the end of Year 11. These globally recognised qualifications represent a major milestone in their academic journey.
            </p>
            <p className="text-[#0A1F44]/75 leading-relaxed">
              Following IGCSE completion, students begin preparation for their final year of secondary school, leading to the West African Senior Secondary Certificate Examination (WASSCE), marking completion of statutory secondary education.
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