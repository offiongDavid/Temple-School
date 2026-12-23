import { Link, useLocation } from 'react-router-dom'
import { Music4, Shirt, Mic, Languages, Feather, Leaf, Calculator, FlaskConical, ChefHat, Palette, Drama, Camera, Plane, HeartHandshake } from 'lucide-react'
import Stats from '../../../components/shared/Stats'
import Affiliates from '../../../components/shared/Affiliates'
import VisitBanner from '../../../components/shared/VisitBanner'

const clubs = [
  { icon: Music4, title: 'Contemporary Dance', desc: 'Promotes dance and performing arts culture.' },
  { icon: Shirt, title: 'Sewing', desc: 'Introduces sewing skills and resourcefulness.' },
  { icon: Mic, title: 'Debating & Public Speaking', desc: 'Builds public speaking confidence and communication.' },
  { icon: Languages, title: 'Languages', desc: 'Develops appreciation for local and global languages.' },
  { icon: Feather, title: 'Poetry', desc: 'Encourages creative linguistic expression.' },
  { icon: Leaf, title: 'Earth Club', desc: 'Promotes sustainability and environmental awareness.' },
  { icon: Calculator, title: 'Maths Club', desc: 'Develops problem-solving and analytical thinking.' },
  { icon: FlaskConical, title: 'Science Club', desc: 'Practical scientific enquiry and experimentation.' },
  { icon: ChefHat, title: 'Cookery', desc: 'Builds culinary knowledge and practical skills.' },
  { icon: Palette, title: 'Art & Craft', desc: 'Enhances creativity and fine motor skills.' },
  { icon: Drama, title: 'Drama', desc: 'Builds empathy and self-expression.' },
  { icon: Camera, title: 'Photography', desc: 'Teaches photography basics and visual storytelling.' },
]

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

export default function Clubs() {
  const location = useLocation()

  return (
    <div className="bg-white">
      <section className="relative py-20 md:py-28 bg-[#F8F6F1]">
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center mb-24">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 mb-6">
                <div className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                <p className="uppercase tracking-[0.18em] text-xs font-semibold text-[#0A1F44]">Student Development</p>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#0A1F44] leading-tight mb-6">
                Clubs & <br className="hidden sm:block" />Co-Curricular Activities
              </h2>
              <p className="text-[#0A1F44]/75 leading-8 max-w-2xl">
                Temple Secondary School offers a wide range of co-curricular activities designed to develop confidence, creativity, discipline and leadership. Every student is encouraged to participate, explore interests and grow beyond the classroom.
              </p>
            </div>
            <div className="relative">
              <div className="relative overflow-hidden rounded-3xl bg-[#0A1F44] p-10 md:p-14">
                <img src="https://cdn-icons-png.flaticon.com/512/3135/3135768.png" alt="Student Activities" className="w-full max-w-sm mx-auto" />
              </div>
            </div>
          </div>

          <div className="mb-28">
            <div className="text-center mb-12">
              <p className="uppercase tracking-[0.15em] text-xs text-[#D4AF37] mb-2">Opportunities</p>
              <h3 className="text-2xl sm:text-3xl font-semibold text-[#0A1F44]">Secondary School Clubs</h3>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {clubs.map((club, i) => (
                <div key={i} className="bg-white border border-gray-100 rounded-2xl p-6">
                  <club.icon className="w-7 h-7 text-[#0A1F44] mb-4" />
                  <h4 className="font-semibold text-[#0A1F44] mb-2">{club.title}</h4>
                  <p className="text-sm text-[#0A1F44]/70">{club.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-28 text-center">
            <p className="uppercase tracking-[0.15em] text-xs text-[#D4AF37] mb-3">Athletics & Recreation</p>
            <h3 className="text-2xl sm:text-3xl font-semibold text-[#0A1F44] mb-10">Sports Activities</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {['Soccer', 'Swimming', 'Athletics', 'High Jump', 'Long Jump', 'Shot Put', 'Javelin', 'Table Tennis', 'Volleyball', 'Basketball', 'Taekwondo', 'Ballet'].map((sport) => (
                <span key={sport} className="px-5 py-2 rounded-full bg-white border border-gray-200 text-[#0A1F44] text-sm">{sport}</span>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-24">
            <div className="bg-white rounded-3xl p-8">
              <Plane className="w-8 h-8 text-[#D4AF37] mb-5" />
              <h3 className="text-2xl font-semibold text-[#0A1F44] mb-4">Field Trips</h3>
              <p className="text-[#0A1F44]/70 leading-7 text-sm">
                Students participate in foreign visits, residential trips and cultural experiences including kayaking, archery, zip wire, coastal walks, fossil hunting and safe camp adventures.
              </p>
            </div>
            <div className="bg-white rounded-3xl p-8">
              <HeartHandshake className="w-8 h-8 text-[#D4AF37] mb-5" />
              <h3 className="text-2xl font-semibold text-[#0A1F44] mb-4">Community Work</h3>
              <p className="text-[#0A1F44]/70 leading-7 text-sm">
                Students engage in service-based projects that develop empathy, leadership and social responsibility while contributing positively to the wider community.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-24">
            {[
              ['15+', 'Student Clubs'],
              ['12+', 'Sports Activities'],
              ['Weekly', 'Club Meetings'],
              ['100%', 'Participation Encouraged'],
            ].map(([num, label], i) => (
              <div key={i} className="bg-white rounded-2xl p-6 text-center">
                <h4 className="text-3xl font-bold text-[#0A1F44] mb-1">{num}</h4>
                <p className="text-sm text-[#0A1F44]/60">{label}</p>
              </div>
            ))}
          </div>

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
        </div>
      </section>

      <Stats />
      <Affiliates />
      <VisitBanner />
    </div>
  )
}