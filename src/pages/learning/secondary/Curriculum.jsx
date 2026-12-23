import { Link, useLocation } from 'react-router-dom'
import { Sparkles, BrainCircuit, GraduationCap, BookOpen, Palette, PlusCircle } from 'lucide-react'
import Stats from '../../../components/shared/Stats'
import Affiliates from '../../../components/shared/Affiliates'
import VisitBanner from '../../../components/shared/VisitBanner'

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
          <h1 className="text-4xl md:text-6xl font-semibold text-white mb-4">Secondary Curriculum</h1>
          <div className="h-1 w-16 bg-[#D4AF37] mx-auto" />
        </div>
      </section>

      <section className="bg-[#F8F6F1] py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-semibold text-[#0A1F44] mb-6">Secondary Curriculum</h2>
              <p className="text-[#0A1F44]/75 leading-relaxed mb-5">
                Temple Secondary School builds upon the strong academic foundations established in Temple Early Years and Temple Primary School.
              </p>
              <p className="text-[#0A1F44]/75 leading-relaxed mb-6">
                Our educational programme is carefully designed to provide a world-class curriculum that develops learners who are self-assured, accountable, creative and inspired.
              </p>
              <div className="space-y-4">
                {[
                  { icon: Sparkles, text: 'Academically rigorous and internationally aligned curriculum' },
                  { icon: BrainCircuit, text: 'Specialist focus in Arts, Sciences and Mathematics' },
                  { icon: GraduationCap, text: 'Preparation for IGCSE and WASSCE qualifications' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <item.icon className="w-5 h-5 text-[#0A1F44] mt-1" />
                    <p className="text-sm text-[#0A1F44]/70">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl shadow-md">
              <img src="https://www.templeschoolng.com/wp-content/uploads/2026/05/Suared-11-1.jpg" alt="Curriculum" className="w-full h-[420px] object-cover" />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-20">
            {[
              { icon: BookOpen, title: 'Core Curriculum', items: ['English', 'Mathematics', 'The Sciences', 'Information & Communication Technology (ICT)', 'French'] },
              { icon: Palette, title: 'Electives', items: ['Humanities', 'Art', 'Design & Technology', 'Physical Education', 'Music'] },
              { icon: PlusCircle, title: 'Optional Subjects', desc: 'Students also follow non-examined courses including Physical Education, Personal Social Health Education and Economics Education.' },
            ].map((card, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm">
                <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mb-4">
                  <card.icon className="w-5 h-5 text-[#0A1F44]" />
                </div>
                <h3 className="text-xl font-semibold text-[#0A1F44] mb-4">{card.title}</h3>
                {card.items ? (
                  <ul className="space-y-2 text-sm text-[#0A1F44]/70">
                    {card.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                ) : (
                  <p className="text-sm text-[#0A1F44]/70 leading-relaxed">{card.desc}</p>
                )}
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-8 mt-20">
            <h3 className="text-2xl font-semibold text-[#0A1F44] mb-8">Learning Pathways</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h4 className="font-semibold text-[#D4AF37] mb-3">Key Stage 3</h4>
                <p className="text-sm text-[#0A1F44]/70">Cambridge Secondary 1 Programme designed to strengthen academic foundations and broaden learner experiences.</p>
              </div>
              <div>
                <h4 className="font-semibold text-[#D4AF37] mb-3">Key Stage 4</h4>
                <p className="text-sm text-[#0A1F44]/70">Cambridge Secondary 2 (IGCSE) Programme preparing students for internationally recognised qualifications.</p>
              </div>
              <div>
                <h4 className="font-semibold text-[#D4AF37] mb-3">Post 16</h4>
                <p className="text-sm text-[#0A1F44]/70">Intensive programme preparing students for the West African Senior School Certificate Examination (WASSCE).</p>
              </div>
            </div>
          </div>

          <div className="mt-20">
            <h3 className="text-2xl font-semibold text-[#0A1F44] mb-8 text-center">Year 12 Subjects</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['English', 'Mathematics', 'Geography', 'Biology', 'Health Science', 'Economics', 'Commerce', 'Business Studies', 'Chemistry', 'Physics', 'English Literature', 'Civic Education', 'Data Processing'].map((subject) => (
                <div key={subject} className="bg-white px-4 py-3 rounded-full text-center text-sm text-[#0A1F44] border border-gray-200">{subject}</div>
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