import { Link, useLocation } from 'react-router-dom'
import { Sparkles, MonitorSmartphone, ShieldCheck } from 'lucide-react'
import Stats from '../../../../components/shared/Stats'
import Affiliates from '../../../../components/shared/Affiliates'
import VisitBanner from '../../../../components/shared/VisitBanner'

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

export default function Year1() {
  const location = useLocation()

  return (
    <div className="bg-white">
      {/* Banner + rest of your existing Year 1 content here */}
      {/* ... keep everything you already have for Year 1 ... */}

      {/* NAVIGATION */}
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