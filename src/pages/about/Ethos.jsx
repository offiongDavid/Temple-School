import { useState } from 'react'
import Stats from '../../components/shared/Stats'
import Affiliates from '../../components/shared/Affiliates'
import VisitBanner from '../../components/shared/VisitBanner'

const pillars = [
  {
    title: 'Successful Learners',
    content: 'We foster a culture of intellectual curiosity and academic rigor, ensuring students don’t just absorb information, but master the art of learning itself.',
  },
  {
    title: 'Confident Individuals',
    content: (
      <>
        <p className="mb-3">Confidence is the byproduct of a supportive environment. We are committed to:</p>
        <ul className="space-y-2 text-sm">
          <li>• <span className="font-semibold">Cultivating Self-Esteem:</span> Building a strong foundation of self-respect and personal worth.</li>
          <li>• <span className="font-semibold">Encouraging Self-Esteem and Self-Respect:</span> Promoting a positive self-image and personal dignity.</li>
          <li>• <span className="font-semibold">Encouraging Personal Aspiration and Ambition:</span> Supporting students in setting and pursuing meaningful goals.</li>
          <li>• <span className="font-semibold">Celebrating Success:</span> Recognizing and valuing the achievements of all students.</li>
        </ul>
      </>
    ),
  },
  {
    title: 'Responsible Citizens',
    content: 'We instill a deep sense of integrity and social consciousness, preparing our students to engage with the world ethically and empathetically.',
  },
  {
    title: 'Effective Contributors',
    content: 'Our students are empowered to take initiative. By promoting a positive ethos across our entire school community, we teach our learners how to collaborate, lead, and make a meaningful impact on the world around them.',
  },
]

export default function Ethos() {
  const [openIndex, setOpenIndex] = useState(1) // second item open by default

  return (
    <div className="bg-white">
      {/* ========== HERO BANNER ========== */}
      <section
        className="relative py-10 md:py-30 overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('https://ik.imagekit.io/u9vfp7lad/P9900630.jpg?updatedAt=1776981870753')" }}
      >
        <div className="absolute inset-0 bg-[#0A1F44]/65" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.12),transparent_65%)]" />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-semibold text-white mb-4">
            Our Ethos
          </h1>
          <div className="h-1 w-16 bg-[#D4AF37] mx-auto" />
        </div>
      </section>

      {/* ========== MAIN CONTENT ========== */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-start">

            {/* LEFT */}
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-semibold text-[#0A1F44]">
                Unlocking Every Child’s Potential
              </h2>

              <p className="text-[#0A1F44]/85 text-[15px] sm:text-[16px] md:text-[17px] leading-7 sm:leading-8">
                At Temple School, we operate on a fundamental belief: every child possesses a unique spark of excellence. Our mission is to identify that specific talent, nurture it with intention, and provide the environment necessary for it to flourish.
              </p>

              <p className="text-[#0A1F44] font-medium">
                We are dedicated to shaping well-rounded individuals through four core pillars of development:
              </p>
            </div>

            {/* RIGHT ACCORDION */}
            <div className="bg-[#F8F6F1] rounded-2xl shadow-sm divide-y divide-gray-200">
              {pillars.map((item, index) => (
                <div key={index}>
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                    className="w-full px-6 py-5 flex justify-between items-center text-left font-medium text-[#0A1F44] hover:bg-white/50 transition"
                  >
                    {item.title}
                    <span className="text-xl font-light">
                      {openIndex === index ? '−' : '+'}
                    </span>
                  </button>

                  {openIndex === index && (
                    <div className="px-6 pb-5 text-[#0A1F44]/75 text-sm leading-relaxed">
                      {item.content}
                    </div>
                  )}
                </div>
              ))}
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