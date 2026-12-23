import { Link } from 'react-router-dom'
import { GraduationCap, Users, Palette, BookOpen, Lightbulb, ShieldCheck } from 'lucide-react'
import Stats from '../../../components/shared/Stats'
import Affiliates from '../../../components/shared/Affiliates'
import VisitBanner from '../../../components/shared/VisitBanner'

export default function Primary() {
  return (
    <div className="bg-white">
      <section className="relative bg-[#F8F6F1] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-20 md:py-28">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-semibold tracking-[0.2em] uppercase mb-6">
                Welcome To Temple School
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-[#0A1F44]">
                The Primary <br />Years
              </h1>
              <p className="mt-6 text-base sm:text-lg text-[#0A1F44]/75 leading-8 max-w-xl">
                Inspiring curiosity, academic excellence, creativity, and leadership through a nurturing learning environment designed for lifelong success.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <Link to="/learning/primary/apply" className="px-6 py-3 rounded-xl bg-[#0A1F44] text-white font-medium hover:bg-[#D4AF37] hover:text-[#0A1F44] transition">
                  Apply Online
                </Link>
                <Link to="/learning/primary/admission" className="px-6 py-3 rounded-xl border border-[#0A1F44]/20 bg-white text-[#0A1F44] font-medium hover:bg-[#0A1F44] hover:text-white transition">
                  Admissions
                </Link>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl shadow-xl">
              <video autoPlay muted loop playsInline className="w-full h-[420px] sm:h-[520px] object-cover">
                <source src="https://www.templeschoolng.com/wp-content/uploads/2026/05/0506.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-[#F8F6F1] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div className="relative overflow-hidden rounded-3xl shadow-xl">
              <img src="https://www.templeschoolng.com/wp-content/uploads/2026/05/DSC_9169.jpg" alt="Primary" className="w-full h-[350px] sm:h-[450px] lg:h-[550px] object-cover" />
            </div>

            <div>
              <p className="uppercase tracking-[0.25em] text-xs font-semibold text-[#D4AF37] mb-4">Primary Education</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0A1F44] leading-tight mb-6">
                Building Strong Foundations <br />for Lifelong Learning
              </h2>
              <p className="text-[#0A1F44]/75 leading-8 mb-8">
                Our Primary Years programme nurtures confident learners who are academically capable, socially responsible, and creatively inspired. From Year 1 to Year 6, pupils develop critical thinking, leadership, innovation, and character within a supportive and engaging environment.
              </p>

              <div className="space-y-5">
                {[
                  { icon: GraduationCap, title: 'Academic Excellence', desc: 'Strong literacy, numeracy, and critical thinking skills through engaging and structured learning.' },
                  { icon: Users, title: 'Leadership & Teamwork', desc: 'Encouraging collaboration, responsibility, and social confidence.' },
                  { icon: Palette, title: 'Creativity & Innovation', desc: 'Inspiring imagination and problem-solving through arts, projects, and co-curricular experiences.' },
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

          <div className="grid md:grid-cols-3 gap-6 mt-20">
            {[
              { icon: BookOpen, title: 'Academic Excellence', desc: 'A broad curriculum that encourages mastery, confidence, and preparation for future academic success.' },
              { icon: Lightbulb, title: 'Innovation & Creativity', desc: 'Developing imaginative thinking and practical problem-solving through engaging classroom experiences.' },
              { icon: ShieldCheck, title: 'Character Development', desc: 'Instilling confidence, discipline, integrity, and respect through strong pastoral care.' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-3xl p-8 shadow-sm">
                <div className="w-14 h-14 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center mb-5">
                  <item.icon className="w-6 h-6 text-[#0A1F44]" />
                </div>
                <h3 className="text-xl font-semibold text-[#0A1F44] mb-3">{item.title}</h3>
                <p className="text-[#0A1F44]/70 leading-7">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-4 mt-20">
            {['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5', 'Year 6'].map((year) => (
              <Link key={year} to={`/learning/primary/${year.toLowerCase().replace(' ', '-')}`} className="px-6 py-3 rounded-full border border-[#0A1F44]/20 text-[#0A1F44] hover:bg-[#0A1F44] hover:text-white transition">
                {year}
              </Link>
            ))}
            <Link to="/learning/primary/clubs" className="px-6 py-3 rounded-full border border-[#0A1F44]/20 text-[#0A1F44] hover:bg-[#0A1F44] hover:text-white transition">Primary Clubs</Link>
            <Link to="/learning/primary/admission" className="px-6 py-3 rounded-full border border-[#0A1F44]/20 text-[#0A1F44] hover:bg-[#0A1F44] hover:text-white transition">Admissions</Link>
            <Link to="/learning/primary/curriculum" className="px-6 py-3 rounded-full border border-[#0A1F44]/20 text-[#0A1F44] hover:bg-[#0A1F44] hover:text-white transition">Curriculum</Link>
            <Link to="/learning/primary/apply" className="px-6 py-3 rounded-full bg-[#D4AF37] text-[#0A1F44] font-semibold hover:bg-[#D4AF37]/90 transition">Apply Online</Link>
          </div>
        </div>
      </section>

      <Stats />
      <Affiliates />
      <VisitBanner />
    </div>
  )
}