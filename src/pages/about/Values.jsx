import { Heart, Users, Globe, Shield, Scale, Target, RefreshCw } from 'lucide-react'
import Stats from '../../components/shared/Stats'
import Affiliates from '../../components/shared/Affiliates'
import VisitBanner from '../../components/shared/VisitBanner'

const coreValues = [
  { icon: Heart, title: 'Love', desc: 'Providing a nurturing foundation of care and belonging.' },
  { icon: Users, title: 'Respect', desc: 'Embracing the inherent dignity and diversity of every individual.' },
  { icon: Globe, title: 'Tolerance', desc: 'Cultivating empathy and open-minded understanding.' },
  { icon: Shield, title: 'Integrity', desc: 'Promoting unwavering honesty and personal responsibility.' },
  { icon: Scale, title: 'Humility', desc: 'Embracing a growth mindset and the courage to learn from others.' },
  { icon: Target, title: 'Discipline', desc: 'Building the focus and consistency required for excellence.' },
  { icon: RefreshCw, title: 'Resilience', desc: 'Developing the inner strength to persevere through challenges.' },
]

export default function Values() {
  return (
    <div className="bg-white">
      {/* ========== HERO BANNER ========== */}
      <section
        className="relative py-10 md:py-30 overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('https://ik.imagekit.io/u9vfp7lad/IMG_3477.JPG?updatedAt=1776458417731')" }}
      >
        <div className="absolute inset-0 bg-[#0A1F44]/65" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.12),transparent_65%)]" />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-semibold text-white mb-4">
            Our Values
          </h1>
          <div className="h-1 w-16 bg-[#D4AF37] mx-auto" />
        </div>
      </section>

      {/* ========== MAIN CONTENT ========== */}
      <section className="py-16 sm:py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">

            {/* LEFT IMAGE */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://ik.imagekit.io/u9vfp7lad/DSC_7480.JPG?updatedAt=1776457303157"
                  alt="Temple School"
                  className="w-full h-[280px] sm:h-[380px] md:h-[480px] lg:h-[620px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44]/50 to-transparent" />
              </div>
            </div>

            {/* RIGHT CONTENT */}
            <div className="lg:col-span-7">
              <div className="mb-8">
                <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] text-[11px] tracking-[0.2em] uppercase font-semibold mb-4">
                  Our Philosophy
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight text-[#0A1F44] font-semibold">
                  Building Character Through Purpose
                </h2>
              </div>

              <div className="space-y-5 mb-10 max-w-2xl text-[#0A1F44]/90">
                <p className="text-[15px] sm:text-base leading-relaxed">
                  At Temple School, we believe that a truly transformative education extends far beyond the walls of the classroom. Our mission is to nurture academically accomplished, well-rounded individuals who possess the agility and confidence to thrive in an ever-evolving global landscape.
                </p>
                <p className="text-[15px] sm:text-base leading-relaxed">
                  We provide an inclusive, vibrant learning environment designed to serve as a springboard for personal achievement. By expanding our students' horizons and fostering a global perspective, we ignite a lifelong passion for learning and equip our graduates to become informed, responsible citizens of the world.
                </p>
              </div>

              {/* Core Values */}
              <div className="mb-10">
                <div className="mb-6">
                  <p className="uppercase tracking-[0.2em] text-[11px] text-[#D4AF37] font-semibold mb-2">
                    Our Core Values
                  </p>
                  <h3 className="text-xl sm:text-2xl text-[#0A1F44] font-semibold">
                    Principles That Shape Our Community
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {coreValues.map((value, i) => (
                    <div
                      key={i}
                      className={`bg-white rounded-xl p-5 border border-gray-100 shadow-sm ${
                        value.title === 'Resilience' ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-11 h-11 rounded-lg bg-[#0A1F44]/5 flex items-center justify-center shrink-0">
                          <value.icon className="w-5 h-5 text-[#0A1F44]" />
                        </div>
                        <div>
                          <h4 className="text-[#0A1F44] font-semibold text-[15px] mb-1">{value.title}</h4>
                          <p className="text-sm text-[#0A1F44]/70 leading-relaxed">{value.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Temple Promise */}
              <div className="relative overflow-hidden rounded-2xl bg-[#0A1F44] p-6 sm:p-7 text-white">
                <span className="inline-block text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold mb-3">
                  The Temple Promise
                </span>
                <p className="text-[15px] sm:text-base leading-relaxed">
                  We provide the nurturing environment necessary for children to grow into confident, capable leaders prepared to shape the future.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>


      <Stats />
      <Affiliates />
      <VisitBanner />

    </div>
  )
}