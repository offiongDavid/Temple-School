import Stats from '../../components/shared/Stats'
import Affiliates from '../../components/shared/Affiliates'
import VisitBanner from '../../components/shared/VisitBanner'

const team = [
  { name: 'Judith Onowighose', role: 'Director of Curriculum and Instruction', img: 'https://www.templeschoolng.com/wp-content/uploads/2026/05/mrsonowigbose.jpg' },
  { name: 'Benjamin Ankamah', role: 'Business Manager', img: 'https://www.templeschoolng.com/wp-content/uploads/2025/12/Mr-Akama-Website.jpg' },
  { name: 'Gloria Rhodes-Nash', role: 'Head of Accounts Department', img: 'https://www.templeschoolng.com/wp-content/uploads/2025/12/Temple-School-Website-pictures-2.jpg' },
  { name: 'Momoh Ometere Sandra', role: 'Human Resources Manager', img: 'https://www.templeschoolng.com/Temple%20School%20Project/Images/Mrs%20momo.jpeg' },
  { name: 'Oseri Owoeye', role: 'Head, Exceptional Learners Department', img: 'https://www.templeschoolng.com/wp-content/uploads/2026/04/Mrs.-OwoeyeHEAD-EXCEPTIONAL-DEPARTMENT-TEMPLE-SCHOOLS-scaled.jpg' },
  { name: 'Rita Johnson-Nadar', role: 'Head of Early Years and Foundation Stages (EYFS)', img: 'https://www.templeschoolng.com/wp-content/uploads/2025/12/Mrs-Johnson-Nadar-HEAD-OF-EARLY-YEARS-FOUNDATION-SCHOOL.jpeg' },
  { name: 'Benita Asinobi', role: 'Head, Temple Primary School', img: 'https://www.templeschoolng.com/wp-content/uploads/2026/04/20240227_210405_0001.png' },
  { name: 'Kelechi Oti', role: 'Principal, Temple Secondary School', img: 'https://www.templeschoolng.com/wp-content/uploads/2025/12/mrs-oti.jpg' },
  { name: 'Ugochi Nnaji', role: 'Head, Temple College', img: 'https://www.templeschoolng.com/Temple%20School%20Project/Images/nnaji.jpeg' },
  { name: 'Adurayemi Ipinolu', role: 'Deputy Head of EYFS / Temple School Counselor', img: 'https://www.templeschoolng.com/wp-content/uploads/2025/07/Mrs-Ipinolu.jpg' },
  { name: 'Jimoh Wasiu', role: 'Head of Examinations Office', img: 'https://www.templeschoolng.com/wp-content/uploads/2026/05/jimoh_1.png' },
  { name: 'Destiny Osumah', role: 'Registrar and Marketing Lead', img: 'https://www.templeschoolng.com/wp-content/uploads/2026/05/Copilot_20260427_184920_1-1.png' },
]

export default function Management() {
  return (
    <div className="bg-white">
      {/* ========== HERO BANNER ========== */}
      <section
        className="relative py-10 md:py-30 overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('https://ik.imagekit.io/u9vfp7lad/DSC_0767.JPG?updatedAt=1776462067833')" }}
      >
        <div className="absolute inset-0 bg-[#0A1F44]/65" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.12),transparent_65%)]" />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-semibold text-white mb-4">
            Management
          </h1>
          <div className="h-1 w-16 bg-[#D4AF37] mx-auto" />
        </div>
      </section>

      {/* ========== MAIN CONTENT ========== */}
      <section className="bg-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-20">
            <p className="uppercase tracking-[0.2em] text-xs text-[#D4AF37] mb-3">Leadership Team</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-[#0A1F44]">Meet Our Management Team</h2>
            <p className="mt-4 text-[#0A1F44]/70 max-w-xl mx-auto">
              A collective of visionary leaders dedicated to excellence, innovation, and student success.
            </p>
          </div>

          {/* Featured Directors */}
          <div className="grid lg:grid-cols-12 gap-12 items-center mb-24">
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div>
                <div className="overflow-hidden rounded-2xl shadow-lg">
                  <img
                    src="https://www.templeschoolng.com/wp-content/uploads/2026/04/Copilot_20260429_003826.png"
                    alt="Mr. Robert Okharedia"
                    className="w-full h-[320px] object-cover"
                  />
                </div>
                <p className="mt-3 text-center text-sm font-semibold text-[#0A1F44]">Mr. Robert Okharedia</p>
                <p className="text-center text-xs text-[#0A1F44]/70">Chairman, Temple Schools</p>
              </div>
              <div>
                <div className="overflow-hidden rounded-2xl shadow-lg">
                  <img
                    src="https://www.templeschoolng.com/wp-content/uploads/2026/05/madam_regenerated.png"
                    alt="Mrs. Shirley Okharedia"
                    className="w-full h-[320px] object-cover"
                  />
                </div>
                <p className="mt-3 text-center text-sm font-semibold text-[#0A1F44]">Mrs. Shirley Okharedia</p>
                <p className="text-center text-xs text-[#0A1F44]/70">Founding Director, Temple Schools</p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="uppercase tracking-[0.2em] text-xs text-[#D4AF37]">Founding Directors</p>
              <h3 className="text-3xl md:text-4xl font-semibold text-[#0A1F44]">
                Mr. & Mrs. Shirley Okharedia and Family
              </h3>
              <p className="text-[#0A1F44]/80 leading-relaxed max-w-xl">
                Guided by a steadfast commitment to vision, discipline, and excellence, our Founding Directors have established Temple School as a premier institution for world-class education. Their leadership fosters an environment dedicated to innovation, academic rigor, and the holistic development of character in every student.
              </p>
            </div>
          </div>

          {/* Team Grid */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold text-[#0A1F44]">Executive & Strategic Leadership</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 md:gap-8">
            {team.map((member, i) => (
              <div key={i} className="bg-[#F8F6F1] rounded-2xl p-4 transition hover:-translate-y-1 hover:shadow-lg">
                <div className="overflow-hidden rounded-xl mb-4 bg-gray-100">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-[200px] object-cover object-top"
                  />
                </div>
                <h4 className="text-[#0A1F44] font-semibold text-sm leading-5">{member.name}</h4>
                <p className="text-xs text-[#0A1F44]/70 mt-1 leading-4">{member.role}</p>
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