import Stats from '../../components/shared/Stats'
import Affiliates from '../../components/shared/Affiliates'
import VisitBanner from '../../components/shared/VisitBanner'

export default function Director() {
  return (
    <div className="bg-[#F8F6F1]">
      {/* ========== FIRST SECTION ========== */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#D4AF37]/5 blur-3xl rounded-full" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#0A1F44]/5 blur-3xl rounded-full" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-14 lg:gap-10 items-center">
            {/* IMAGE */}
            <div className="lg:col-span-7 relative">
              <div className="relative overflow-hidden rounded-tl-[80px] rounded-br-[80px] rounded-tr-3xl rounded-bl-3xl bg-white shadow-xl">
                <img
                  src="https://www.templeschoolng.com/wp-content/uploads/2026/05/DSC_8215_squared-scaled.jpg"
                  alt="Mrs Shirley Okharedia"
                  className="w-full h-[400px] sm:h-[500px] lg:h-[620px] object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44]/30 via-transparent to-transparent pointer-events-none" />
              </div>

              <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-md rounded-2xl px-5 py-4 shadow-xl hidden sm:block">
                <p className="text-xs uppercase tracking-[0.18em] text-[#D4AF37] font-semibold mb-1">
                  Temple School
                </p>
                <p className="text-[#0A1F44] font-semibold">
                  Excellence Through Leadership
                </p>
              </div>
            </div>

            {/* TEXT */}
            <div className="lg:col-span-5 relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 mb-6">
                <div className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                <p className="uppercase tracking-[0.18em] text-[11px] font-semibold text-[#D4AF37]">
                  Leadership
                </p>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold text-[#0A1F44] leading-[1.05] tracking-tight mb-6">
                Meet Our <br />
                <span className="text-[#D4AF37]">Founding Director</span>
              </h1>

              <p className="text-[#0A1F44] text-lg font-medium mb-6 leading-relaxed">
                Welcome to Temple School | Lagos, Nigeria
              </p>

              <p className="text-[#0A1F44] text-base sm:text-lg leading-7 sm:leading-8 mb-6 sm:mb-8 max-w-xl">
                “Cultivate curiosity, achieve excellence. We are committed to nurturing every child’s intellectual, social, and emotional growth through world-class education while shaping confident future leaders.”
              </p>

              <div className="flex items-start gap-4 border-t border-[#0A1F44]/15 pt-6">
                <div className="w-1 h-16 rounded-full bg-[#D4AF37]" />
                <div>
                  <p className="text-[#0A1F44] font-semibold text-xl">Mrs. Shirley Okharedia</p>
                  <p className="text-[#0A1F44]/80 text-sm mt-1">Director, Temple School</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== MESSAGE SECTION ========== */}
      <section className="py-16 sm:py-24 md:py-32 bg-[#F8F6F1] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-40">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-[#D4AF37]/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-[#0A1F44]/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-8">
              <div>
                <p className="uppercase tracking-widest text-xs sm:text-sm font-semibold text-[#D4AF37] mb-3">
                  Director’s Address
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#0A1F44] tracking-tight leading-tight">
                  A Message from <br className="hidden sm:inline" />the Director
                </h2>
              </div>

              <div className="relative bg-[#0A1F44] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://www.templeschoolng.com/wp-content/uploads/2026/05/DSC_8215_squared-scaled.jpg"
                  alt="Mrs Shirley Okharedia"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44]/70 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5">
                  <p className="text-[#D4AF37] uppercase tracking-[0.2em] text-[10px] mb-2">Founding Director</p>
                  <p className="text-white text-lg font-semibold">Mrs Shirley Okharedia</p>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-7 lg:bg-white lg:border lg:border-gray-100/80 lg:shadow-xl rounded-none lg:rounded-3xl p-0 sm:p-2 lg:p-8 xl:p-12 relative">
              <span className="hidden lg:block text-8xl font-serif text-[#D4AF37]/15 absolute right-12 top-6 select-none pointer-events-none">“</span>

              <div className="space-y-5 sm:space-y-6 text-[15px] sm:text-[16px] md:text-[17px] leading-7 sm:leading-8 text-[#0A1F44]/90">
                <p>
                  At <span className="font-semibold text-[#0A1F44]">Temple School</span>, we believe that education is far more than the simple transmission of knowledge; it is the deliberate cultivation of curiosity, discipline, and excellence in every child entrusted to our care.
                </p>
                <p>
                  For over two decades, our institution has remained steadfast in its commitment to providing a premier co-educational experience. From the nurturing foundational years at our <span className="font-semibold text-[#0A1F44]">Ilupeju</span> campus to the advanced learning environments in <span className="font-semibold text-[#0A1F44]">Ikeja</span>, we guide our students through a carefully structured journey designed to unlock their full potential.
                </p>

                <p className="font-bold text-[#0A1F44] text-base sm:text-lg pt-3 border-b border-[#0A1F44]/10 pb-1">
                  Our Educational Philosophy
                </p>
                <p>We recognize that every child is unique. Our approach is built upon three core pillars:</p>

                <ul className="space-y-3 sm:space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-[#D4AF37] mt-1.5 text-xs">◆</span>
                    <span><span className="font-semibold text-[#0A1F44]">Personalized Learning:</span> Tailoring our teaching to meet individual student needs.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#D4AF37] mt-1.5 text-xs">◆</span>
                    <span><span className="font-semibold text-[#0A1F44]">Rigorous Assessment:</span> Utilizing continuous feedback to ensure consistent progress.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#D4AF37] mt-1.5 text-xs">◆</span>
                    <span><span className="font-semibold text-[#0A1F44]">Global Curriculum:</span> Aligning our academics with international standards to ensure our learners thrive in an ever-evolving world.</span>
                  </li>
                </ul>

                <p className="font-bold text-[#0A1F44] text-base sm:text-lg pt-4 border-b border-[#0A1F44]/10 pb-1">
                  Beyond the Classroom
                </p>
                <p>
                  Our mission extends well beyond academic markers. We are dedicated to raising <span className="font-semibold text-[#0A1F44]">confident, morally grounded, and forward-thinking individuals</span> who are prepared to contribute meaningfully to global society.
                </p>
                <p>
                  At Temple School, the learning journey transcends the classroom walls. Through diverse enrichment programs, collaborative projects, and robust community engagement, our students develop the essential life skills required for leadership and lifelong success.
                </p>

                <p className="font-bold text-[#0A1F44] text-base sm:text-lg pt-4 border-b border-[#0A1F44]/10 pb-1">
                  Looking Forward
                </p>
                <p>
                  As we continue to grow, our vision remains steadfast: to uphold a proud tradition of excellence while embracing the innovations of the future. We ensure that every child who walks through our doors leaves equipped, empowered, and inspired.
                </p>
                <p className="text-[#0A1F44] font-semibold text-base sm:text-lg pt-2">
                  Together, we are not just educating students; we are shaping the leaders of tomorrow.
                </p>
              </div>

              <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-[#0A1F44]/10">
                <p className="text-[#0A1F44] font-bold text-base sm:text-lg lg:text-xl">Mrs Shirley Okharedia</p>
                <p className="text-xs sm:text-sm font-medium text-[#0A1F44]/70">Founding Director</p>
                <p className="text-[10px] sm:text-xs text-[#D4AF37] uppercase tracking-widest mt-1 font-semibold">Temple School</p>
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