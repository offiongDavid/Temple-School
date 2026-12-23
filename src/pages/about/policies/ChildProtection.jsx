import Affiliates from '../../../components/shared/Affiliates'

const commitments = [
  {
    title: 'Our Commitment',
    desc: 'We are dedicated to creating a safe and nurturing environment where every child is protected from harm and supported in their emotional, physical, and social development.',
  },
  {
    title: 'Prevention & Awareness',
    desc: 'Through training, structured policies, and awareness programmes, we ensure that every member of our community understands their role in safeguarding children.',
  },
  {
    title: 'Early Identification',
    desc: 'Our staff are trained to recognise early signs of concern, ensuring swift and appropriate action is taken to protect every child.',
  },
  {
    title: 'Safe Recruitment',
    desc: 'We follow strict recruitment processes, including background checks and safeguarding training, ensuring only qualified and responsible individuals work with our children.',
  },
  {
    title: 'Confidential Reporting',
    desc: 'All concerns are handled with discretion and professionalism, with clear procedures to ensure children receive the protection they need.',
  },
  {
    title: 'Continuous Improvement',
    desc: 'Our safeguarding policies are reviewed regularly to align with best practices and evolving child protection standards.',
  },
]

export default function ChildProtection() {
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
            Child Protection Policy
          </h1>
          <div className="h-1 w-16 bg-[#D4AF37] mx-auto" />
        </div>
      </section>

      {/* ========== MAIN CONTENT ========== */}
      <section className="bg-[#F8F6F1] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {commitments.map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm">
                <h3 className="text-xl font-semibold text-[#0A1F44] mb-4">{item.title}</h3>
                <p className="text-[#0A1F44]/75 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-20 bg-[#0A1F44] p-10 md:p-14 text-center text-white rounded-2xl">
            <h3 className="text-2xl md:text-3xl font-semibold mb-4">
              Your Child’s Safety is Our Priority
            </h3>
            <p className="text-white/80 max-w-2xl mx-auto">
              We partner with families, staff, and the wider community to ensure every child feels safe, supported, and empowered every day.
            </p>
          </div>
        </div>
      </section>

      <Affiliates />
    </div>
  )
}