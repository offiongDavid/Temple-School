import { Link, useLocation } from 'react-router-dom'
import Stats from '../../../components/shared/Stats'
import Affiliates from '../../../components/shared/Affiliates'
import VisitBanner from '../../../components/shared/VisitBanner'

const navLinks = [
  { name: 'Year 1', path: '/learning/secondary/year-1' },
  { name: 'Year 2', path: '/learning/secondary/year-2' },
  { name: 'Year 3', path: '/learning/secondary/year-3' },
  { name: 'Year 4', path: '/learning/secondary/year-4' },
  { name: 'Year 5', path: '/learning/secondary/year-5' },
  { name: 'Year 6', path: '/learning/secondary/year-6' },
  { name: 'Secondary Clubs', path: '/learning/secondary/clubs' },
  { name: 'Admissions', path: '/learning/secondary/admission' },
  { name: 'Curriculum', path: '/learning/secondary/curriculum' },
  { name: 'Apply Online', path: '/learning/secondary/apply', isApply: true },
]

export default function ApplyOnline() {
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
          <h1 className="text-4xl md:text-6xl font-semibold text-white mb-4">Online Application</h1>
          <div className="h-1 w-16 bg-[#D4AF37] mx-auto" />
        </div>
      </section>

      <section className="py-16 px-6 lg:px-20 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#0A1F44] text-center mb-10">Apply Online – Secondary</h2>

          <form action="https://formsubmit.co/info@templeschoolng.com" method="POST" className="space-y-6">
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_next" value="" />

            <div className="grid md:grid-cols-2 gap-6">
              <input type="text" name="Student First Name" placeholder="Student's First Name *" required className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-[#0A1F44]" />
              <input type="text" name="Student Middle Name" placeholder="Student's Middle Name" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-[#0A1F44]" />
            </div>

            <input type="text" name="Student Last Name" placeholder="Student's Last Name/Surname *" required className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-[#0A1F44]" />
            <input type="tel" name="Parent Phone" placeholder="Parent Mobile Number *" required className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-[#0A1F44]" />
            <input type="email" name="Parent Email" placeholder="Parent Email Address *" required className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-[#0A1F44]" />

            <div>
              <label className="block mb-2 font-medium text-[#0A1F44]">How did you hear about us?</label>
              <select name="Referral" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-[#0A1F44]">
                <option>Edusko</option>
                <option>Online/website</option>
                <option>Facebook</option>
                <option>Instagram</option>
                <option>School Compass</option>
                <option>Teacher Referral</option>
                <option>School Event/Visit</option>
                <option>Parent Referral</option>
                <option>Attend other arm of the School</option>
                <option>Others</option>
              </select>
            </div>

            <button type="submit" className="w-full bg-[#0A1F44] text-white py-3 rounded-xl hover:bg-[#D4AF37] hover:text-[#0A1F44] transition font-medium">
              Submit Application
            </button>
          </form>
        </div>
      </section>

      <section className="pb-20">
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