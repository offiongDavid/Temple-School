import { Link, useLocation } from 'react-router-dom'
import { Music4, Shirt, Mic, Languages, Feather, Leaf, Calculator, FlaskConical, ChefHat, Palette, Theater, Camera, Star, Shield, Music, Plane, HeartHandshake } from 'lucide-react'
import Stats from '../../../../components/shared/Stats'
import Affiliates from '../../../../components/shared/Affiliates'
import VisitBanner from '../../../../components/shared/VisitBanner'

const clubs = [
  { icon: Music4, title: 'Contemporary Dance', desc: 'Promotes dance and performing arts culture.' },
  { icon: Shirt, title: 'Sewing', desc: 'Introduces sewing skills and resourcefulness.' },
  { icon: Mic, title: 'Debating', desc: 'Builds confidence in public speaking.' },
  { icon: Languages, title: 'Languages', desc: 'Develops interest in local languages.' },
  { icon: Feather, title: 'Poetry', desc: 'Promotes creative linguistic expression.' },
  { icon: Leaf, title: 'Earth Club', desc: 'Encourages environmentally friendly habits.' },
  { icon: Calculator, title: 'Maths Club', desc: 'Develops thinking and problem solving skills.' },
  { icon: FlaskConical, title: 'Science Club', desc: 'Cultivates practical scientific enquiry.' },
  { icon: ChefHat, title: 'Cookery', desc: 'Introduces basic culinary skills.' },
  { icon: Palette, title: 'Art & Craft', desc: 'Enhances creativity and fine motor skills.' },
  { icon: Theater, title: 'Drama', desc: 'Builds empathy and self-expression.' },
  { icon: Camera, title: 'Photography', desc: 'Teaches photography basics.' },
  { icon: Star, title: 'Ballet', desc: 'Dedicated club for ballet learners.' },
  { icon: Shield, title: 'Taekwondo', desc: 'Develops discipline and mastery.' },
  { icon: Music, title: 'Choir', desc: 'Builds voice confidence and expression.' },
]

export default function Clubs() {
  return (
    <div className="bg-white">
      <section className="relative py-20 md:py-28 bg-[#F8F6F1]">
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-28">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 mb-6">
                <div className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                <p className="uppercase tracking-[0.18em] text-xs font-semibold text-[#0A1F44]">Co-Curricular Learning</p>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#0A1F44] leading-tight mb-6">
                Primary Clubs <br className="hidden sm:block" />& Activities
              </h2>
              <p className="text-[#0A1F44]/75 leading-8 max-w-2xl">
                A wide range of co-curricular activities is available for Temple children. Through enrichment opportunities beyond the classroom, pupils develop creativity, confidence, teamwork, discipline and leadership skills.
              </p>
            </div>
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden bg-[#0A1F44] p-10 md:p-14">
                <img src="https://cdn-icons-png.flaticon.com/512/1995/1995574.png" alt="Primary Activities" className="w-full max-w-sm mx-auto" />
              </div>
            </div>
          </div>

          <div className="mb-28">
            <div className="text-center mb-12">
              <p className="uppercase tracking-[0.15em] text-xs text-[#D4AF37] mb-3">Creative Learning</p>
              <h3 className="text-2xl sm:text-3xl font-semibold text-[#0A1F44]">Primary School Clubs</h3>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {clubs.map((club, i) => (
                <div key={i} className="bg-white border border-gray-100 rounded-2xl p-6 text-center">
                  <club.icon className="w-8 h-8 text-[#0A1F44] mx-auto mb-4" />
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
              {['Soccer', 'Swimming', 'Athletics', 'High Jump', 'Long Jump', 'Shot Put', 'Javelin', 'Table Tennis', 'Volleyball', 'Basketball'].map((sport) => (
                <span key={sport} className="px-5 py-2 rounded-full bg-white border border-gray-200 text-[#0A1F44] text-sm">{sport}</span>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-24">
            <div className="bg-white rounded-3xl p-8">
              <Plane className="w-8 h-8 text-[#D4AF37] mb-4" />
              <h3 className="text-xl font-semibold text-[#0A1F44] mb-3">Field Trips</h3>
              <p className="text-[#0A1F44]/70">Students participate in foreign visits and residential trips that expand cultural awareness and provide exciting outdoor adventures.</p>
            </div>
            <div className="bg-white rounded-3xl p-8">
              <HeartHandshake className="w-8 h-8 text-[#D4AF37] mb-4" />
              <h3 className="text-xl font-semibold text-[#0A1F44] mb-3">Community Work</h3>
              <p className="text-[#0A1F44]/70">Pupils engage in projects that build empathy, responsibility and awareness of community needs.</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              ['15+', 'Student Clubs'],
              ['10+', 'Sports Options'],
              ['Weekly', 'Club Meetings'],
              ['100%', 'Participation Encouraged'],
            ].map(([num, label], i) => (
              <div key={i} className="bg-white rounded-2xl p-6 text-center">
                <h4 className="text-3xl font-bold text-[#0A1F44] mb-1">{num}</h4>
                <p className="text-sm text-[#0A1F44]/60">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Stats />
      <Affiliates />
      <VisitBanner />
    </div>
  )
}