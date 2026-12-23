import { Link, useLocation } from 'react-router-dom'
import { FileText, GraduationCap, Check, BadgeCheck, Clock3, PhoneCall, ClipboardCheck } from 'lucide-react'
import Stats from '../../../components/shared/Stats'
import Affiliates from '../../../components/shared/Affiliates'
import VisitBanner from '../../../components/shared/VisitBanner'

const navLinks = [
  { name: 'Creche', path: '/learning/early-years/creche' },
  { name: 'Pre School 1', path: '/learning/early-years/pre-school-1' },
  { name: 'Pre School 2', path: '/learning/early-years/pre-school-2' },
  { name: 'Reception', path: '/learning/early-years/reception' },
  { name: 'Admissions', path: '/learning/early-years/admission' },
  { name: 'Curriculum', path: '/learning/early-years/curriculum' },
  { name: 'Apply Online', path: '/learning/early-years/apply', isApply: true },
]

export default function Admission() {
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
          <h1 className="text-4xl md:text-6xl font-semibold text-white mb-4">Admission Policy</h1>
          <div className="h-1 w-16 bg-[#D4AF37] mx-auto" />
        </div>
      </section>

      <section className="bg-[#F8F6F1] py-16 sm:py-20 md:py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0A1F44]/5 border border-[#0A1F44]/10 text-[#0A1F44] text-xs tracking-[0.25em] uppercase font-medium mb-5">
              Admissions
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#0A1F44] leading-tight mb-5">
              Early Years Admission Information
            </h2>
            <p className="text-[#0A1F44]/75 leading-8">
              Everything you need to know about securing admission into Temple School’s Early Years section — from age requirements and assessments to registration and orientation.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-10">
            <div className="space-y-8">
              <div className="bg-white rounded-3xl p-8 border border-gray-100">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-[#0A1F44]" />
                  </div>
                  <h3 className="text-2xl font-semibold text-[#0A1F44]">Admissions Policy</h3>
                </div>
                <p className="text-[#0A1F44]/75 leading-8">
                  These guidelines outline the admission process and requirements for children seeking entry into Temple School. Our admissions process is designed to ensure that every child is placed in an environment that supports their growth, development, and readiness for learning.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-8 border border-gray-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-[#0A1F44]" />
                  </div>
                  <h3 className="text-2xl font-semibold text-[#0A1F44]">Academic Requirements</h3>
                </div>
                <div className="space-y-4">
                  {[
                    'Completed registration forms must be submitted with required supporting documents.',
                    'Reception pupils are assessed in Literacy and Numeracy before admission.',
                    'Preschool applicants may spend a day in class for observation and placement support.',
                    'Admission decisions are based on school discretion and readiness benchmarks.',
                  ].map((text, i) => (
                    <div key={i} className="flex gap-4 items-start">
                      <div className="w-7 h-7 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mt-0.5 shrink-0">
                        <Check className="w-4 h-4 text-[#0A1F44]" />
                      </div>
                      <p className="text-sm text-[#0A1F44]/70 leading-7">{text}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-10 p-6 rounded-2xl bg-[#F8F6F1]">
                  <h4 className="text-lg font-semibold text-[#0A1F44] mb-5">Required Documents</h4>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {['Passport Photograph', 'Birth Certificate', 'Previous School Report', 'Exercise Books Samples'].map((doc, i) => (
                      <div key={i} className="flex gap-3 items-start">
                        <BadgeCheck className="w-5 h-5 text-[#D4AF37] mt-0.5" />
                        <p className="text-sm text-[#0A1F44]/70">{doc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-[#0A1F44] text-white rounded-3xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                    <Clock3 className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <h3 className="text-2xl font-semibold">Age Requirements</h3>
                </div>
                <div className="space-y-4">
                  {[
                    ['Baby Room', '6 Months'],
                    ['Crèche', '1+ Years'],
                    ['Preschool 1', '2+ Years'],
                    ['Preschool 2', '3+ Years'],
                    ['Reception', '4+ Years'],
                  ].map(([label, age], i) => (
                    <div key={i} className="flex items-center justify-between border-b border-white/10 pb-3 last:border-0">
                      <span className="text-sm text-white/80">{label}</span>
                      <span className="text-sm font-medium text-[#D4AF37]">{age}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-3xl p-8 border border-gray-100">
                <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center mb-5">
                  <PhoneCall className="w-5 h-5 text-[#0A1F44]" />
                </div>
                <h3 className="text-2xl font-semibold text-[#0A1F44] mb-4">Parent Contact Details</h3>
                <p className="text-sm text-[#0A1F44]/70 leading-8">
                  Parents are required to provide updated home, office, and emergency contact information during registration to ensure smooth communication and support during emergencies.
                </p>
              </div>

              <div className="bg-[#F8F6F1] rounded-3xl p-8">
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center mb-5">
                  <ClipboardCheck className="w-5 h-5 text-[#0A1F44]" />
                </div>
                <h3 className="text-2xl font-semibold text-[#0A1F44] mb-4">Reference Requirement</h3>
                <p className="text-sm text-[#0A1F44]/70 leading-8">
                  A confidential school report may be required for pupils applying into Years 5 and above as part of the admission review process.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-20">
            <div className="text-center mb-12">
              <span className="text-[#D4AF37] uppercase tracking-[0.25em] text-xs font-medium">Admission Process</span>
              <h3 className="text-3xl sm:text-4xl font-semibold text-[#0A1F44] mt-3">Steps to Follow</h3>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                ['01', 'Registration Form', 'Obtain and complete the registration form.'],
                ['02', 'Submit Documents', 'Attach all required documents for processing.'],
                ['03', 'School Visit', 'Attend an individual visit or observation session.'],
                ['04', 'Assessment', 'Eligible pupils complete entrance assessments.'],
                ['05', 'Acceptance', 'Successful applicants receive admission offers.'],
                ['06', 'Orientation', 'New families attend orientation before resumption.'],
              ].map(([num, title, desc], i) => (
                <div key={i} className="bg-white rounded-2xl p-7 shadow-sm">
                  <div className="text-[#D4AF37] text-3xl font-bold mb-4">{num}</div>
                  <h4 className="font-semibold text-[#0A1F44] mb-2">{title}</h4>
                  <p className="text-sm text-[#0A1F44]/70">{desc}</p>
                </div>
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