import { Link, useLocation } from 'react-router-dom'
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

export default function AdmissionUpdate() {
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
          <h1 className="text-4xl md:text-6xl font-semibold text-white mb-4">Admission Updates</h1>
          <div className="h-1 w-16 bg-[#D4AF37] mx-auto" />
        </div>
      </section>

      <section className="bg-[#F8F6F1] py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-semibold text-[#0A1F44] mb-6">Primary Admission Updates</h2>
          <p className="text-[#0A1F44]/75 leading-8 mb-8">
            This page will be updated with the latest admission information, key dates, and announcements for the Primary section. Content will be refined shortly.
          </p>
          <div className="bg-white rounded-3xl p-10">
            <p className="text-[#0A1F44]/70">Admission information for the current academic session will appear here.</p>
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
      </section>

      <Stats />
      <Affiliates />
      <VisitBanner />
    </div>
  )
}