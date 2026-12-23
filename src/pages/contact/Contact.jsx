import Stats from '../../components/shared/Stats'
import Affiliates from '../../components/shared/Affiliates'
import VisitBanner from '../../components/shared/VisitBanner'

export default function Contact() {
  return (
    <div className="bg-white">
      <section
        className="relative py-10 md:py-30 overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('https://www.templeschoolng.com/wp-content/uploads/2026/05/P8570653.webp')" }}
      >
        <div className="absolute inset-0 bg-[#0A1F44]/65" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15),transparent_65%)]" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-semibold text-white mb-4">Contact Us</h1>
          <div className="h-1 w-16 bg-[#D4AF37] mx-auto" />
        </div>
      </section>

      <section className="py-20 px-4 md:px-10">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-semibold text-[#0A1F44]">Get In Touch With Us</h1>
          <p className="mt-4 text-[#0A1F44]/70 max-w-2xl mx-auto">
            You can use the form below to contact us for more details about our school, admissions, and enquiries.
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-white/70 backdrop-blur-xl shadow-xl rounded-2xl p-6 md:p-10 border border-[#0A1F44]/10">
          <form action="https://formsubmit.co/info@templeschoolng.com" method="POST" className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input type="hidden" name="_captcha" value="false" />

            <div>
              <label className="text-sm font-medium text-[#0A1F44]">Your Name*</label>
              <input type="text" name="name" required className="w-full mt-2 p-3 border-b-2 border-gray-300 focus:border-[#0A1F44] outline-none bg-transparent" />
            </div>

            <div>
              <label className="text-sm font-medium text-[#0A1F44]">Your Email*</label>
              <input type="email" name="email" required className="w-full mt-2 p-3 border-b-2 border-gray-300 focus:border-[#0A1F44] outline-none bg-transparent" />
            </div>

            <div>
              <label className="text-sm font-medium text-[#0A1F44]">Phone Number*</label>
              <input type="text" name="phone" required className="w-full mt-2 p-3 border-b-2 border-gray-300 focus:border-[#0A1F44] outline-none bg-transparent" />
            </div>

            <div>
              <label className="text-sm font-medium text-[#0A1F44]">How did you hear about us?</label>
              <select name="source" className="w-full mt-2 p-3 border-b-2 border-gray-300 focus:border-[#0A1F44] outline-none bg-transparent">
                <option>Other</option>
                <option>Social Media</option>
                <option>Friend / Family</option>
                <option>Google Search</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="text-sm font-medium text-[#0A1F44]">Subject</label>
              <input type="text" name="subject" className="w-full mt-2 p-3 border-b-2 border-gray-300 focus:border-[#0A1F44] outline-none bg-transparent" />
            </div>

            <div className="md:col-span-2">
              <label className="text-sm font-medium text-[#0A1F44]">Tell Us How We Can Help*</label>
              <textarea name="message" rows="5" required className="w-full mt-2 p-3 border-2 border-gray-200 focus:border-[#0A1F44] rounded-lg outline-none bg-transparent"></textarea>
            </div>

            <div className="md:col-span-2 flex justify-end">
              <button type="submit" className="px-8 py-3 rounded-full bg-[#0A1F44] text-white font-medium hover:bg-[#D4AF37] hover:text-[#0A1F44] transition-all shadow-md">
                Submit
              </button>
            </div>
          </form>
        </div>
      </section>

      <Stats />
      <Affiliates />
      <VisitBanner />
    </div>
  )
}