import { Link } from 'react-router-dom'
import { Users, BookOpenCheck, HeartHandshake, GraduationCap, ShieldCheck, Trophy } from 'lucide-react'
import Stats from '../../../components/shared/Stats'
import Affiliates from '../../../components/shared/Affiliates'
import VisitBanner from '../../../components/shared/VisitBanner'

export default function Secondary() {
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
                The Secondary <br />School Experience
              </h1>
              <p className="mt-6 text-base sm:text-lg text-[#0A1F44]/75 leading-8 max-w-xl">
                Empowering students through academic excellence, leadership, innovation, and personal growth within a vibrant and supportive secondary learning environment.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <Link to="/learning/secondary/apply" className="px-6 py-3 rounded-xl bg-[#0A1F44] text-white font-medium hover:bg-[#D4AF37] hover:text-[#0A1F44] transition">
                  Apply Online
                </Link>
                <Link to="/learning/secondary/admission" className="px-6 py-3 rounded-xl border border-[#0A1F44]/20 bg-white text-[#0A1F44] font-medium hover:bg-[#0A1F44] hover:text-white transition">
                  Admissions
                </Link>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-3xl shadow-xl">
              <video autoPlay muted loop playsInline className="w-full h-[420px] sm:h-[520px] object-cover">
                <source src="https://ik.imagekit.io/ddusctmqi/Temple_Hero_Videos/Secondary_1.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-[#F8F6F1] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div className="relative overflow-hidden rounded-3xl shadow-xl">
              <img src="https://www.templeschoolng.com/wp-content/uploads/2026/05/YEAR-7A-FREE-STYLE-PHOTOGRAPH-scaled.jpg" alt="Secondary" className="w-full h-[350px] sm:h-[450px] lg:h-[550px] object-cover" />
            </div>
            <div>
              <p className="uppercase tracking-[0.25em] text-xs font-semibold text-[#D4AF37] mb-4">Secondary Education</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0A1F44] leading-tight mb-6">
                Building Confident & <br />Independent Learners
              </h2>
              <p className="text-[#0A1F44]/75 leading-8 mb-8">
                At Temple School, Year 7 marks the beginning of greater independence, deeper academic engagement, and stronger organisational skills. Students develop confidence, leadership, responsibility, and resilience within a nurturing and academically stimulating environment.
              </p>
              <div className="space-y-5">
                {[
                  { icon: Users, title: 'Transition Support', desc: 'Senior buddy programmes and induction systems help students settle confidently into secondary school life.' },
                  { icon: BookOpenCheck, title: 'Broad Curriculum', desc: 'Students engage with sciences, humanities, arts, ICT, languages, and mathematics.' },
                  { icon: HeartHandshake, title: 'Pastoral Care', desc: 'Tutor time and PSHE lessons nurture emotional wellbeing, confidence, and personal development.' },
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
              { icon: GraduationCap, title: 'Academic Excellence', desc: 'Students explore a rigorous curriculum designed to strengthen analytical and critical thinking skills.' },
              { icon: ShieldCheck, title: 'Student Development', desc: 'Building confidence, maturity, independence, and social responsibility.' },
              { icon: Trophy, title: 'Sports & Enrichment', desc: 'Football, basketball, swimming, volleyball, taekwondo, athletics, and international games.' },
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

          <div className="bg-white rounded-3xl shadow-sm p-8 mt-20">
            <p className="text-[#0A1F44]/75 leading-8">
              In collaboration with parents, teachers encourage all Year 7 students to immerse themselves fully in Temple Secondary School life from their very first day. Enrichment assemblies, Tutor Time, and PSHE lessons create a nurturing environment where students grow in confidence, leadership, and maturity.
            </p>
            <p className="text-[#0A1F44]/75 leading-8 mt-5">
              Students also enjoy access to modern sporting facilities including football, volleyball, basketball, tag rugby, taekwondo, swimming, and athletics. Outstanding athletes in Years 7 and 8 may participate in international COBIS Secondary Games hosted across different countries worldwide.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mt-20">
            <Link to="/learning/secondary/year-8" className="px-6 py-3 rounded-full border border-[#0A1F44]/20 text-[#0A1F44] hover:bg-[#0A1F44] hover:text-white transition">Year 8</Link>
            <Link to="/learning/secondary/year-9" className="px-6 py-3 rounded-full border border-[#0A1F44]/20 text-[#0A1F44] hover:bg-[#0A1F44] hover:text-white transition">Year 9</Link>
            <Link to="/learning/secondary/year-10" className="px-6 py-3 rounded-full border border-[#0A1F44]/20 text-[#0A1F44] hover:bg-[#0A1F44] hover:text-white transition">Year 10</Link>
            <Link to="/learning/secondary/year-11" className="px-6 py-3 rounded-full border border-[#0A1F44]/20 text-[#0A1F44] hover:bg-[#0A1F44] hover:text-white transition">Year 11</Link>
            <Link to="/learning/secondary/clubs" className="px-6 py-3 rounded-full border border-[#0A1F44]/20 text-[#0A1F44] hover:bg-[#0A1F44] hover:text-white transition">Secondary Clubs</Link>
            <Link to="/learning/secondary/admission" className="px-6 py-3 rounded-full border border-[#0A1F44]/20 text-[#0A1F44] hover:bg-[#0A1F44] hover:text-white transition">Admissions</Link>
            <Link to="/learning/secondary/curriculum" className="px-6 py-3 rounded-full border border-[#0A1F44]/20 text-[#0A1F44] hover:bg-[#0A1F44] hover:text-white transition">Curriculum</Link>
            <Link to="/learning/secondary/apply" className="px-6 py-3 rounded-full bg-[#D4AF37] text-[#0A1F44] font-semibold hover:bg-[#D4AF37]/90 transition">Apply Online</Link>
          </div>
        </div>
      </section>

      <Stats />
      <Affiliates />
      <VisitBanner />
    </div>
  )
}