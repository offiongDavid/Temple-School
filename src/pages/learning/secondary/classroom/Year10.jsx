import { Link, useLocation } from 'react-router-dom'
import { BookCopy, BadgeCheck, Mic, GraduationCap, Users2, Globe2 } from 'lucide-react'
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

export default function Year10() {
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
          <h1 className="text-4xl md:text-6xl font-semibold text-white mb-4">Year 10</h1>
          <div className="h-1 w-16 bg-[#D4AF37] mx-auto" />
        </div>
      </section>

      <section className="bg-[#F8F6F1] py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-semibold text-[#0A1F44] mb-4">Secondary Year 10</h3>
              <p className="text-[#0A1F44]/75 leading-relaxed mb-6">
                Year 10 marks the beginning of Senior Secondary education at Temple School. This is a pivotal stage where students begin taking more definitive steps towards their future aspirations after making specific curriculum choices.
              </p>
              <p className="text-[#0A1F44]/75 leading-relaxed mb-6">
                Students undertake rigorous studies across their selected curriculum areas, building the academic depth and discipline required for success over the next three years.
              </p>
              <div className="space-y-4">
                {[
                  { icon: BookCopy, text: 'Focused curriculum choices aligned with future academic pathways' },
                  { icon: BadgeCheck, text: 'Leadership development through SRC and student governance' },
                  { icon: Mic, text: 'Competitive elections and public speaking opportunities' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <item.icon className="w-5 h-5 text-[#0A1F44] mt-1" />
                    <p className="text-sm text-[#0A1F44]/70">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl shadow-md">
              <img src="https://www.templeschoolng.com/wp-content/uploads/2026/05/YEAR-10B-AKINYEMI-scaled.jpg" alt="Year 10" className="w-full h-[420px] object-cover" />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-20">
            {[
              { icon: GraduationCap, title: 'Academic Specialisation', desc: 'Students begin specialised academic pathways through selected curriculum areas that align with their future ambitions.' },
              { icon: Users2, title: 'Student Leadership', desc: 'Year 10 students form the backbone of the Student Representative Council (SRC), representing the student voice.' },
              { icon: Globe2, title: 'Global Exposure', desc: 'Core participation in TempleMUN and annual COBISMUN conferences hosted internationally.' },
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
            <h3 className="text-xl font-semibold text-[#0A1F44] mb-6">Leadership & Representation</h3>
            <p className="text-[#0A1F44]/75 leading-relaxed mb-4">
              Year 10 is highly significant in the development of Temple students. Through the competitive Student Representative Council electoral process, students gain valuable leadership exposure and develop strong communication and public speaking skills.
            </p>
            <p className="text-[#0A1F44]/75 leading-relaxed">
              Year 10 students also form the core membership of TempleMUN, Temple School’s Model United Nations programme, representing different countries at annual COBISMUN conferences held across various countries each year.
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