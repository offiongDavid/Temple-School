import { Link, useLocation } from 'react-router-dom'
import { Award, FileCheck2, TrendingUp, Waves, Shield, Flag, Music4, Activity, Languages } from 'lucide-react'
import Stats from '../../../components/shared/Stats'
import Affiliates from '../../../components/shared/Affiliates'
import VisitBanner from '../../../components/shared/VisitBanner'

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
          <h1 className="text-4xl md:text-6xl font-semibold text-white mb-4">Primary Curriculum</h1>
          <div className="h-1 w-16 bg-[#D4AF37] mx-auto" />
        </div>
      </section>

      <section className="bg-[#F8F6F1] py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block px-4 py-1 rounded-full bg-[#D4AF37]/10 text-[#0A1F44] text-sm font-medium mb-5">
              Final Primary Year
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-[#0A1F44] mb-6">Year Six</h1>
            <p className="text-lg text-[#0A1F44]/75 leading-relaxed mb-5">
              Year 6 is the final year of primary education and a key transition class in Temple Preparatory School, for pupils aged 10–11 years.
            </p>
            <p className="text-[#0A1F44]/75 leading-relaxed">
              It marks the end of Key Stage 2 and prepares pupils for a smooth and confident transition into secondary education.
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl shadow-xl">
            <img src="https://ik.imagekit.io/u9vfp7lad/DSC_5335.JPG?updatedAt=1776981881580" alt="Year 6" className="w-full h-[460px] object-cover" />
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 rounded-full bg-[#D4AF37]/10 text-[#0A1F44] text-sm font-medium mb-4">Academic Structure</span>
            <h2 className="text-4xl font-bold text-[#0A1F44]">Curriculum & Assessments</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-[#F8F6F1] p-8 rounded-3xl">
              <h3 className="text-2xl font-semibold text-[#0A1F44] mb-6">Core Learning Areas</h3>
              <ul className="space-y-3 text-[#0A1F44]/70">
                <li>• Literacy</li>
                <li>• Numeracy</li>
                <li>• Science</li>
                <li>• ICT</li>
              </ul>
            </div>
            <div className="bg-[#F8F6F1] p-8 rounded-3xl">
              <h3 className="text-2xl font-semibold text-[#0A1F44] mb-6">Broader Curriculum</h3>
              <ul className="space-y-3 text-[#0A1F44]/70">
                <li>• French</li>
                <li>• Yoruba</li>
                <li>• History & Geography</li>
                <li>• Citizenship & RE</li>
                <li>• Design & Technology</li>
                <li>• Art & Music</li>
                <li>• Physical Education</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-[#F8F6F1]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-[#0A1F44] mb-6">Examinations & Assessments</h2>
            <p className="text-[#0A1F44]/75 leading-relaxed mb-5">
              Pupils undertake internal exams based on the English National Curriculum (SATs) and external Cambridge Checkpoint examinations in English, Mathematics and Science.
            </p>
            <p className="text-[#0A1F44]/75 leading-relaxed">
              These assessments help identify strengths and areas for improvement and ensure academic readiness for secondary education.
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl shadow-lg">
            <img src="https://images.unsplash.com/photo-1588072432836-e10032774350" alt="Assessments" className="w-full h-[430px] object-cover" />
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-[#0A1F44] mb-6">Cambridge Checkpoint Exams</h2>
          <p className="text-[#0A1F44]/75 max-w-4xl mx-auto leading-relaxed mb-10">
            The Cambridge Checkpoint Examination, written in April, is a diagnostic assessment that evaluates pupils’ ability in English, Mathematics and Science. It provides international benchmarking and detailed feedback reports.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Award, title: 'International Benchmark' },
              { icon: FileCheck2, title: 'Detailed Reports' },
              { icon: TrendingUp, title: 'Progress Tracking' },
            ].map((item, i) => (
              <div key={i} className="bg-[#F8F6F1] p-8 rounded-3xl">
                <item.icon className="w-7 h-7 text-[#0A1F44] mx-auto mb-4" />
                <h3 className="font-semibold text-[#0A1F44]">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-[#F8F6F1]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#0A1F44]">Co-Curricular Activities</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Waves, title: 'Swimming' },
              { icon: Shield, title: 'Taekwondo' },
              { icon: Flag, title: 'Scouts' },
              { icon: Music4, title: 'Contemporary Dance' },
              { icon: Activity, title: 'Tag Rugby' },
              { icon: Languages, title: 'Languages Club' },
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm text-center">
                <item.icon className="w-8 h-8 text-[#0A1F44] mx-auto mb-4" />
                <h3 className="font-semibold text-[#0A1F44]">{item.title}</h3>
              </div>
            ))}
          </div>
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

      <Stats />
      <Affiliates />
      <VisitBanner />
    </div>
  )
}