import { Link } from 'react-router-dom'
import Affiliates from '../../../components/shared/Affiliates'
import Stats from '../../../components/shared/Stats'

export default function SafeguardingStatement() {
  return (
    <div className="bg-white">
      {/* ========== HERO BANNER ========== */}
      <section
        className="relative py-10 md:py-30 overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('https://www.templeschoolng.com/wp-content/uploads/2026/05/safeguarding-banner.jpg')" }}
      >
        <div className="absolute inset-0 bg-[#0A1F44]/65" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.12),transparent_65%)]" />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-semibold text-white mb-4">
            Safeguarding 
          </h1>
          <div className="h-1 w-16 bg-[#D4AF37] mx-auto" />
        </div>
      </section>

      {/* ========== INTRO ========== */}
      <section className="bg-[#F8F6F1] py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center">
          <div className="space-y-5 text-center md:text-left">
            <h1 className="text-2xl sm:text-3xl md:text-5xl font-semibold text-[#0A1F44] leading-tight">
              Safeguarding Statement
            </h1>
            <p className="text-[#0A1F44] font-medium text-base sm:text-lg">
              Guiding Your Child’s Journey at Temple
            </p>
            <div className="h-[3px] w-16 bg-[#D4AF37] mx-auto md:mx-0" />
          </div>

          <div className="space-y-5 text-[#0A1F44]/85 leading-relaxed text-[14px] sm:text-[15px] md:text-[16px] text-justify">
            <p>
              At Temple School, the safety and well-being of our students are at the heart of everything we do.
              We believe that a secure environment is the essential foundation for academic excellence and personal growth.
            </p>

            <div>
              <h3 className="font-semibold text-[#0A1F44] mb-2">Our Commitment to Care</h3>
              <p>
                Our dedicated leadership team is unwavering in its commitment to maintaining a
                <span className="font-medium"> nurturing, transparent, and protective atmosphere</span>.
                We don't just meet standards; we strive to set them, ensuring that every child feels valued
                and safe from the moment they step onto our campus.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-[#0A1F44] mb-2">How We Protect Our Students</h3>
              <ul className="space-y-3 list-disc pl-5">
                <li><span className="font-semibold">Comprehensive Policies:</span> Rigorous protocols that govern every aspect of student life and campus safety.</li>
                <li><span className="font-semibold">Continuous Training:</span> Regular, specialized professional development for all staff members to stay ahead of best practices in child protection.</li>
                <li><span className="font-semibold">Open Communication:</span> A culture of trust where students, parents, and educators can engage in honest dialogue regarding well-being.</li>
                <li><span className="font-semibold">A Secure Learning Space:</span> A holistic environment designed to support children as they navigate their journey, both inside and outside the classroom.</li>
              </ul>
            </div>

            <p className="font-medium text-[#0A1F44]">
              At Temple School, we protect the present so our students can confidently build their future.
            </p>
          </div>
        </div>
      </section>

      {/* ========== DETAILED STATEMENT ========== */}
      <section className="bg-[#F8F6F1] py-16 md:py-24">
        <div className="w-full px-4 sm:px-6 lg:max-w-7xl lg:mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h1 className="text-2xl sm:text-3xl md:text-5xl font-semibold text-[#0A1F44]">Safeguarding Statement</h1>
            <div className="h-[3px] w-16 sm:w-20 bg-[#D4AF37] mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-10 items-start">
            {/* LEFT PANEL */}
            <div className="bg-[#0A1F44] text-white p-5 sm:p-6 md:p-8 rounded-3xl shadow-lg">
              <p className="leading-7 sm:leading-8 text-[14px] sm:text-[15px] md:text-[16px] text-justify">
                young persons in our charge. Recognising that the welfare of these children and young people is
                an integral part of the work we do, which is educating the whole child, we declare our belief
                that all children and young people, regardless of age, disability, identity, race, religion or
                belief, have an equal right to protection from all types of harm or abuse.
              </p>
            </div>

            {/* RIGHT CONTENT */}
            <div className="lg:col-span-2 space-y-6 md:space-y-8 text-[#0A1F44]/85 text-[14px] sm:text-[15px] md:text-[16px] leading-7 sm:leading-8">
              <p className="text-justify">
                As such, all members of staff and volunteers are expected to share this commitment. All policies
                which articulate our commitment to the safety and wellbeing of our children, including the Child
                Protection, Safeguarding and Health and Safety Policies, can be accessed from our website.
              </p>
              <p className="text-justify">
                All candidates applying to work at Temple School must be willing to undergo child protection
                screening, including checks with past employers. All staff complete mandatory regular training
                in both Safeguarding and Child Protection and we review our Safeguarding Policies annually.
              </p>
              <p className="text-justify">
                All members of staff are expected to adhere to our Code of Conduct, which includes a
                demonstrated commitment to all our safeguarding practices.
              </p>
              <p className="text-justify">
                When there are concerns about a child’s safety, it may become necessary to share information and
                work in partnership with other agencies. We will ensure any such concerns are discussed in the
                first instance, with parent or carers, unless we have reason to believe that such a move could
                in any way compromise the welfare of the child.
              </p>

              <div className="border-l-4 border-[#D4AF37] pl-4">
                <p className="text-[#0A1F44] font-medium text-justify">
                  Temple School actively supports the work being done by the Lagos State Government through
                  the Office of Education Quality Assurance.
                </p>
              </div>

              {/* CONTACT */}
              <div className="bg-white p-4 sm:p-5 md:p-6 rounded-2xl shadow-md space-y-4">
                <p className="font-semibold text-[#0A1F44]">Safeguarding Coordinators:</p>
                <p className="text-justify">Designated Safeguarding Lead (DSL)- Adeola Arofin (The Principal). [DSL@templeschoolng.com]</p>
                <p className="text-justify">Assistant Designated Safeguarding Leads (ADSL):</p>
                <ul className="space-y-3 list-disc pl-5">
                  <li>Adurayemi Ipinolu (Deputy Head, Early Years) [ADSLEYFS@templeschoolng.com]</li>
                  <li>Judith Onowighose (Head of Pastoral, Primary) [ADSLPrimary@templeschoolng.com]</li>
                  <li>Kelechi Oti (Head of Pastoral, Secondary) [ADSLSecondary@templeschoolng.com]</li>
                  <li>Ugochi Nnaji (College Counsellor). [ADSLCollege@templeschoolng.com]</li>
                </ul>
              </div>

              {/* PUBLICITY */}
              <div className="bg-[#0A1F44]/5 p-4 sm:p-5 md:p-6 rounded-2xl border border-[#0A1F44]/10 space-y-5">
                <h3 className="text-[#0A1F44] font-semibold text-lg">Publicity</h3>
                <p className="text-justify">
                  At Temple School, we believe in educating the whole child. Thus, we have built a rich array
                  of curricular and cocurricular programmes that blend well to provide the holistic education
                  we pride ourselves for. These generate many joyful memories in school, which parents and
                  carers would naturally wish to preserve through photos and videos. While this seems a very
                  agreeable practice, we are very mindful of our duty of care towards all our children. We
                  take our commitment to safeguarding very seriously and this covers the area of photographic
                  and video images.
                </p>
                <p className="text-justify">
                  Parents, carers and relatives who take photographs at school productions, sports days, or
                  any of our other programmes must be mindful to keep such for the enjoyment of individual
                  families only. They may not be published in any form of print or on the internet, (including
                  social networking sites), shared with others outside the family unit, or used in any other
                  way that could potentially place a child at risk. We will send out reminders regularly and
                  emphasise this before such programmes. We will also, where practical, keep a record of
                  parents and relatives taking photographs or videos.
                </p>
                <p className="text-justify">
                  In some extenuating circumstances, a parent or carer may not wish their child to be
                  photographed or videoed. In such instances, we ask that parents contact us to discuss their
                  needs.
                </p>
                <p className="text-justify">
                  Occasionally, the local press will be invited to take photographs of school events and
                  special achievements. We like to use photographs of our children on our website, in school
                  documents, for parent information meetings, in newsletters, and on our display screens
                  around the school. If you do not wish photographs of your child to be used for these
                  purposes, then please contact the Principal.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="relative bg-[#0A1F44] overflow-hidden py-20">
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="space-y-6 text-center md:text-left">
              <h1 className="text-3xl md:text-5xl font-semibold text-white leading-tight">
                Child Protection Policy
              </h1>
              <div className="w-20 h-[3px] bg-[#D4AF37] mx-auto md:mx-0" />
              <p className="text-white/90 leading-relaxed text-[15px] md:text-base max-w-lg">
                The New Safeguarding and Child Protection Policy. At Temple, we believe in nurturing the four
                main domains of Child Development: mental, social, physical and spiritual. We also believe that
                Safeguarding and Child Protection is everybody’s responsibility.
              </p>
              <Link
                to="/about/policies/child-protection"
                className="inline-flex items-center gap-2 bg-[#D4AF37] text-[#0A1F44] px-6 py-3 rounded-xl font-semibold hover:bg-[#D4AF37]/90 transition"
              >
                Click to know more
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            <div className="flex justify-center">
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 shadow-xl max-w-md">
                <h3 className="text-white font-semibold mb-3">Safe. Secure. Protected.</h3>
                <p className="text-white/80 text-sm leading-relaxed">
                  Every child deserves a secure environment where they can grow, learn, and thrive without fear.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

<Stats />
      <Affiliates />
      
    </div>
  )
}