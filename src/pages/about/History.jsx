import Stats from '../../components/shared/Stats'
import Affiliates from '../../components/shared/Affiliates'
import VisitBanner from '../../components/shared/VisitBanner'


export default function History() {
  return (
    <div className="bg-white">
      {/* ========== HERO BANNER ========== */}
      <section
        className="relative py-10 md:py-30 overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('https://ik.imagekit.io/u9vfp7lad/DSC_7582.JPG?updatedAt=1776981873208')" }}
      >
        <div className="absolute inset-0 bg-[#0A1F44]/65" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.12),transparent_65%)]" />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-semibold text-white mb-4">
            Our History
          </h1>
          <div className="h-1 w-16 bg-[#D4AF37] mx-auto" />
        </div>
      </section>

      {/* ========== MAIN CONTENT ========== */}
      <section className="py-16 sm:py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Header */}
          <div className="max-w-3xl mb-14 sm:mb-16 lg:mb-20">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-[2px] bg-[#D4AF37]" />
              <p className="uppercase tracking-[0.2em] text-xs font-semibold text-[#D4AF37]">
                Our Journey
              </p>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-[#0A1F44]">
              A Legacy of Growth & Excellence
            </h2>
            <p className="mt-6 text-[#0A1F44]/80 text-base leading-relaxed">
              Discover the inspiring story of Temple School. From humble beginnings to a thriving institution committed to nurturing future leaders through innovation, excellence, and holistic development.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* LEFT CONTENT */}
            <div className="lg:col-span-7 space-y-8">

              {/* Card 1 */}
              <div className="bg-[#F8F6F1] rounded-2xl p-6 sm:p-8">
                <h3 className="text-xl font-semibold text-[#0A1F44] mb-3">Our Educational Foundation</h3>
                <p className="text-[#0A1F44]/80 text-base leading-relaxed">
                  Temple School is more than an institution; it is a <span className="font-semibold text-[#0A1F44]">launching pad for future leaders</span> and a sanctuary for lifelong learners. Since 2004, we have nurtured bright minds within a serene environment on the Lagos Mainland, delivering a world-class education through a unique fusion of the <span className="font-semibold text-[#0A1F44]">British National Curriculum</span>, Cambridge Curriculum, and enriched <span className="font-semibold text-[#0A1F44]">Nigerian heritage</span>.
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-[#F8F6F1] rounded-2xl p-6 sm:p-8">
                <h3 className="text-xl font-semibold text-[#0A1F44] mb-3">From Humble Beginnings to a Thriving Community</h3>
                <p className="text-[#0A1F44]/80 text-base leading-relaxed mb-6">
                  Our story began in 2004 with a small, dedicated cohort of just seven students. Driven by an uncompromising passion for academic distinction, that initial spark quickly grew. By 2006, we expanded to accommodate our rapidly growing family of learners, and by 2009, <span className="font-semibold text-[#0A1F44]">Temple Secondary School</span> opened its doors boasting dynamic curricula and forward-thinking facilities.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="rounded-xl bg-white p-4 text-center border border-gray-100">
                    <p className="text-2xl font-semibold text-[#0A1F44]">2004</p>
                    <p className="text-sm text-[#0A1F44]/70 mt-1">Temple School Founded</p>
                  </div>
                  <div className="rounded-xl bg-white p-4 text-center border border-gray-100">
                    <p className="text-2xl font-semibold text-[#0A1F44]">2006</p>
                    <p className="text-sm text-[#0A1F44]/70 mt-1">School Expansion</p>
                  </div>
                  <div className="rounded-xl bg-white p-4 text-center border border-gray-100">
                    <p className="text-2xl font-semibold text-[#0A1F44]">2009</p>
                    <p className="text-sm text-[#0A1F44]/70 mt-1">Secondary School Opens</p>
                  </div>
                </div>
              </div>

              {/* Card 3 */}
              <div className="bg-[#F8F6F1] rounded-2xl p-6 sm:p-8">
                <h3 className="text-xl font-semibold text-[#0A1F44] mb-3">Evolution of Excellence</h3>
                <p className="text-[#0A1F44]/80 text-base leading-relaxed mb-6">
                  In 2015, we reached a pivotal milestone by transitioning to our <span className="font-semibold text-[#0A1F44]">permanent, state-of-the-art campus in Ikeja</span>. Designed to inspire, our campus serves as a modern hub for holistic development.
                </p>
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-white border border-gray-100">
                    <h4 className="font-semibold text-[#0A1F44] mb-1">Elite Athletics</h4>
                    <p className="text-[#0A1F44]/70 text-sm">Full-sized basketball and volleyball courts, a professional sports field, and a swimming pool.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white border border-gray-100">
                    <h4 className="font-semibold text-[#0A1F44] mb-1">Modern Boarding</h4>
                    <p className="text-[#0A1F44]/70 text-sm">Safe and comfortable residential facilities that feel like a second home.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white border border-gray-100">
                    <h4 className="font-semibold text-[#0A1F44] mb-1">Innovative Classrooms</h4>
                    <p className="text-[#0A1F44]/70 text-sm">Stimulating learning environments equipped with the latest educational technology.</p>
                  </div>
                </div>
              </div>

              {/* Card 4 */}
              <div className="bg-[#0A1F44] rounded-2xl p-6 sm:p-8 text-white">
                <h3 className="text-xl font-semibold mb-4">More Than Just Bricks and Mortar</h3>
                <p className="text-white/80 text-base leading-relaxed mb-6">
                  At the heart of Temple School is a safe, inclusive, and welcoming community where every child is seen, heard, and valued.
                </p>
                <div className="grid sm:grid-cols-3 gap-5">
                  <div>
                    <h4 className="font-semibold mb-1">Curiosity & Exploration</h4>
                    <p className="text-white/70 text-sm">Encouraging students to ask “why” and “how.”</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Academic Rigor</h4>
                    <p className="text-white/70 text-sm">Pushing the boundaries of excellence in every discipline.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Character Development</h4>
                    <p className="text-white/70 text-sm">Building the ethical foundation for global citizenship.</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-8">
                <p className="text-[#0A1F44] text-base leading-relaxed">
                  <span className="font-semibold">Our Vision:</span> At Temple School, we provide the wings every child needs to soar, ensuring they have the confidence and competence to reach their full potential.
                </p>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://www.templeschoolng.com/wp-content/uploads/2026/05/DSC_5753-scaled.jpg"
                  alt="Temple School Campus"
                  className="w-full h-[420px] sm:h-[560px] lg:h-[680px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44]/60 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <div className="bg-[#0A1F44]/80 backdrop-blur-md rounded-2xl p-4">
                    <h4 className="text-white font-semibold text-base">Temple School Campus</h4>
                    <p className="text-white/80 text-sm">Inspiring future leaders through innovation and excellence.</p>
                  </div>
                </div>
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