import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import Stats from '../../../components/shared/Stats'
import Affiliates from '../../../components/shared/Affiliates'
import VisitBanner from '../../../components/shared/VisitBanner'

export default function College() {
  const [open, setOpen] = useState(null)

  const toggle = (key) => setOpen(open === key ? null : key)

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative min-h-screen flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://www.templeschoolng.com/wp-content/uploads/2026/05/DSC_5726-1-scaled.jpg" alt="Temple College" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44]/90 via-[#0A1F44]/40 to-transparent" />

        <div className="absolute top-0 left-0 w-full z-20">
          <div className="max-w-7xl mx-auto px-6 py-8 flex items-center justify-between">
            <div>
              <h2 className="text-white text-2xl md:text-3xl font-semibold">Temple College</h2>
              <div className="w-24 h-1 bg-[#D4AF37] mt-2 rounded-full" />
            </div>
            <Link to="/learning/college/apply" className="bg-[#D4AF37] text-[#0A1F44] px-6 py-3 rounded-full font-medium hover:bg-white transition">
              Apply Now
            </Link>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-24 w-full">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl lg:text-9xl font-bold text-white leading-none mb-6">Study</h1>
            <p className="text-xl md:text-2xl text-white/90 font-medium mb-8">A-Levels & Foundation</p>
            <p className="text-white/80 text-base md:text-lg max-w-lg leading-relaxed">
              A world-class academic experience designed to prepare students for higher education, leadership, and global success.
            </p>
            <div className="flex flex-wrap gap-4 mt-10">
              <a href="#pathway" className="bg-[#D4AF37] text-[#0A1F44] px-7 py-3 rounded-full font-medium hover:scale-105 transition">Explore Programmes</a>
              <a href="#pathway" className="border border-white/30 text-white px-7 py-3 rounded-full hover:bg-white hover:text-[#0A1F44] transition">Learn More</a>
            </div>
          </div>
        </div>
      </section>

      {/* Content + Stats */}
      <section className="relative py-24 bg-[#F8F6F1]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-semibold text-[#0A1F44] leading-tight">
              Equipping students with advanced knowledge and skills for higher education and future careers.
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div className="space-y-6">
              <span className="inline-block px-4 py-2 rounded-full bg-[#D4AF37]/10 text-[#0A1F44] text-sm font-medium">
                Temple College Excellence
              </span>
              <h3 className="text-2xl md:text-4xl font-semibold text-[#0A1F44] leading-snug">
                A pathway designed for ambitious learners ready for global opportunities.
              </h3>
              <p className="text-[#0A1F44]/75 text-lg leading-relaxed max-w-xl">
                Temple College offers a rigorous academic experience that combines advanced subject mastery, university preparation, leadership development and career-focused pathways.
              </p>
              <div className="grid sm:grid-cols-2 gap-5 pt-6">
                <div className="bg-white p-5 rounded-2xl shadow-sm">
                  <h4 className="text-[#0A1F44] font-semibold mb-2">University Preparation</h4>
                  <p className="text-sm text-[#0A1F44]/70">Structured programmes that prepare students for higher education success.</p>
                </div>
                <div className="bg-white p-5 rounded-2xl shadow-sm">
                  <h4 className="text-[#0A1F44] font-semibold mb-2">Career Readiness</h4>
                  <p className="text-sm text-[#0A1F44]/70">Skills development focused on leadership, innovation and confidence.</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-3xl shadow-xl">
                <img src="https://www.templeschoolng.com/wp-content/uploads/2026/05/Suared-4-1.jpg" alt="Students" className="w-full h-[550px] object-cover" />
              </div>
              <div className="absolute -left-8 bottom-10 bg-[#D4AF37] text-[#0A1F44] px-8 py-8 rounded-3xl shadow-2xl">
                <h3 className="text-5xl font-bold">90%</h3>
                <p className="text-sm font-medium mt-2 leading-relaxed max-w-[150px]">University placement and career readiness success rate</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Pathways */}
      <section className="relative py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative max-w-6xl mx-auto mb-20">
            <div className="overflow-hidden rounded-3xl shadow-xl">
              <img src="https://www.templeschoolng.com/wp-content/uploads/2026/05/Temple-Advert-6-scaled.jpg" alt="Pathways" className="w-full h-[500px] object-cover" />
            </div>
            <div className="absolute -bottom-10 right-6 md:right-12 bg-[#0A1F44] text-white px-8 py-8 rounded-3xl shadow-2xl">
              <h3 className="text-5xl md:text-6xl font-bold">95%</h3>
              <p className="text-sm md:text-base mt-3 max-w-[180px] leading-relaxed text-white/90">Academic excellence and progression success rate</p>
            </div>
          </div>

          <div id="pathway" className="text-center max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-semibold text-[#0A1F44] mb-4">Academic Pathways</h2>
            <div className="w-28 h-1.5 bg-[#D4AF37] rounded-full mx-auto mb-8" />
            <p className="text-lg text-[#0A1F44]/75 leading-relaxed max-w-3xl mx-auto">
              Temple College provides structured academic pathways designed to equip students with the knowledge, confidence and global competencies required for university admission and future professional success. Through personalised guidance, rigorous instruction and career-focused support, students are empowered to excel beyond the classroom.
            </p>
          </div>
        </div>
      </section>

      {/* OSSD Accordion */}
      <section className="py-5 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="rounded-2xl overflow-hidden border border-gray-200">
            <button onClick={() => toggle('ossd')} className="w-full bg-[#D4AF37] px-8 py-6 flex items-center justify-between text-left">
              <h2 className="text-lg md:text-xl font-bold text-[#0A1F44]">The Ontario Secondary School Diploma Programme (OSSD)</h2>
              <ChevronDown className={`w-6 h-6 text-[#0A1F44] transition-transform ${open === 'ossd' ? 'rotate-180' : ''}`} />
            </button>
            {open === 'ossd' && (
              <div className="p-8 md:p-10 bg-white">
                <div className="space-y-5 mb-12 text-[#0A1F44]/75">
                  <p>Temple College partners with Braemar College to offer students access to the Ontario Secondary School Diploma Programme (OSSD), providing a globally recognised academic route into leading universities across Canada and beyond.</p>
                  <p>This pathway equips students with strong academic foundations, flexibility in subject combinations and personalised university guidance for future success.</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { title: 'Humanities', items: ['English Literature', 'History', 'Geography', 'Social Sciences', 'Politics', 'Philosophy', 'Dramatic Arts'] },
                    { title: 'Art & Design', items: ['Visual Arts', 'Media Studies', 'Design Principles', 'Creative Practice', 'Communication Tech', 'Music', 'Philosophy'] },
                    { title: 'Math & Science', items: ['Advanced Mathematics', 'Biology', 'Chemistry', 'Physics', 'English'] },
                    { title: 'Business', items: ['English', 'Advanced Mathematics', 'Financial Accounting', 'International Business', 'Business Leadership'] },
                  ].map((card, i) => (
                    <div key={i} className="bg-[#F8F6F1] p-6 rounded-2xl">
                      <h3 className="font-semibold text-[#0A1F44] mb-4">{card.title}</h3>
                      <ul className="space-y-2 text-sm text-[#0A1F44]/70 list-disc pl-4">
                        {card.items.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Cambridge Accordion */}
      <section className="py-5 px-6 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="rounded-2xl overflow-hidden border border-gray-200">
            <button onClick={() => toggle('cambridge')} className="w-full bg-[#0A1F44] text-white px-8 py-6 flex justify-between items-center">
              <h2 className="text-lg md:text-xl font-bold text-left">Cambridge Advanced Level Programme</h2>
              <ChevronDown className={`w-6 h-6 transition-transform ${open === 'cambridge' ? 'rotate-180' : ''}`} />
            </button>
            {open === 'cambridge' && (
              <div className="p-8 md:p-10 bg-white space-y-8">
                <div className="space-y-5 text-[#0A1F44]/75 leading-relaxed">
                  <p>The Cambridge Advanced Level exam is an international school leaving qualification regulated by the British Council.</p>
                  <p>We deliver the traditional 2-year programme: Advanced Subsidiary (AS) and Advanced Level (A2), paying individual attention to students, engaging in smaller group sizes and providing a nurturing environment.</p>
                  <p>Within this framework, we offer a variety of subject choices coupled with well-equipped science and computer laboratories to meet the demands of advanced study.</p>
                  <p>Students usually take four subjects in the first year and focus on three (3) subjects for the A2 level.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#0A1F44] mb-6">Cambridge Advanced Level Subjects</h3>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {['Art and Design', 'Accounting', 'Biology', 'Business Studies', 'Economics', 'Chemistry', 'English Language', 'English Literature', 'Further Mathematics', 'Mathematics', 'Physics'].map((subject) => (
                      <div key={subject} className="bg-[#F8F6F1] p-4 rounded-xl text-[#0A1F44] font-medium">{subject}</div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* WASSCE Accordion */}
      <section className="py-5 pb-20 px-6 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="rounded-2xl overflow-hidden border border-gray-200">
            <button onClick={() => toggle('wassce')} className="w-full bg-[#D4AF37] text-[#0A1F44] px-8 py-7 flex justify-between items-center">
              <h2 className="text-lg md:text-xl font-bold text-left">West African Senior School Certificate Examination Programme</h2>
              <ChevronDown className={`w-7 h-7 transition-transform ${open === 'wassce' ? 'rotate-180' : ''}`} />
            </button>
            {open === 'wassce' && (
              <div className="p-8 md:p-12 bg-white">
                <div className="space-y-5 text-[#0A1F44]/75 leading-relaxed mb-12">
                  <p>This is a standardized examination in West Africa administered by the West African Examination Council (WAEC).</p>
                  <p>This intensive one-year programme provides students with an alternative to A-Levels, preparing them for the national school leaving certificate examination held annually in May/June.</p>
                  <p>Students choose a maximum of 9 subjects, including compulsory courses such as English Language, Mathematics, Digital Technology and Civic Education.</p>
                  <p>The qualification is awarded upon successful completion of the examination, providing a strong pathway into higher education.</p>
                </div>
                <h3 className="text-xl md:text-2xl font-semibold text-[#0A1F44] mb-8">Available Subjects</h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {['English Language', 'Mathematics', 'Digital Technology', 'Civic Education', 'Further Mathematics', 'Geography', 'History', 'Literature', 'Physics', 'Chemistry', 'Biology', 'Visual Art', 'Government', 'Commerce', 'Accounting'].map((subject) => (
                    <div key={subject} className="bg-[#F8F6F1] p-4 rounded-xl text-[#0A1F44] font-medium">{subject}</div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <Stats />
      <Affiliates />
      <VisitBanner />
    </div>
  )
}