import Stats from '../../components/shared/Stats'
import Affiliates from '../../components/shared/Affiliates'
import VisitBanner from '../../components/shared/VisitBanner'

export default function ELD() {
  return (
    <div className="bg-white">
      <section
        className="relative py-10 md:py-30 overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('https://www.templeschoolng.com/wp-content/uploads/2026/05/P8630173.webp')" }}
      >
        <div className="absolute inset-0 bg-[#0A1F44]/65" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15),transparent_65%)]" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-semibold text-white mb-4">Exceptional Learners Department (ELD)</h1>
          <div className="h-1 w-16 bg-[#D4AF37] mx-auto" />
        </div>
      </section>

      <section className="bg-[#F8F6F1] py-20 px-6 lg:px-20">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl lg:text-5xl text-[#0A1F44] tracking-wide">ELD</h1>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          <div className="space-y-6 text-[#0A1F44]/75 leading-relaxed">
            <p>
              The whole team at Temple school is committed to providing a welcoming, attractive, and stimulating environment to support the needs and develop the learning of the children and families in the school. All areas of school life are inclusive, and the teaching is tailored toward individual learning, providing challenge and support; encouraging everyone to reach their full potential.
            </p>
            <p>
              Our school is staffed by a team of qualified teachers, teaching assistants, speech therapists and occupational therapists. Staff provide a positive ethos to enable the children to work towards the development of ‘life skills’ and instil life-long learning aspirations for everyone through a range of activities which are fun and enjoyable. Our ELN provision ranges from subject intervention to full support.
            </p>
          </div>
          <div>
            <img src="https://i.pinimg.com/736x/27/bf/42/27bf42481d3c6669cf62cf539c32f53c.jpg" alt="ELD" className="w-full max-w-md mx-auto" />
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          <div className="order-2 lg:order-1">
            <img src="https://i.pinimg.com/736x/6d/84/e5/6d84e5158b61d2b1e26565f6c96e5c9a.jpg" alt="Intervention" className="w-full max-w-md mx-auto" />
          </div>
          <div className="order-1 lg:order-2 space-y-6">
            <h2 className="text-3xl text-[#0A1F44]">Intervention</h2>
            <p className="text-[#0A1F44]/75 leading-relaxed">
              The intervention programme involves a teaching assistant available to your child three times a week during specific subjects that require extra attention. This involves review of lessons during one-on-one or small group study periods, differentiation of activities, instruction and assessments, access arrangements for international examinations, behaviour monitoring, setting academic targets, handwriting improvement and weekly monitoring reports.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          <div className="space-y-6">
            <h2 className="text-3xl text-[#0A1F44]">Full Support</h2>
            <p className="text-[#0A1F44]/75 leading-relaxed">
              The full support programme involves a send specialist offering full time support in all subjects and developmental areas including social, emotional, and physical development. An individualised educational plan (IEP) is designed to address all developmental areas that require improvement and identifying and harnessing areas of strength. Full support also includes speech therapy, occupational therapy, one-on-one study sessions, differentiation of activities, instruction and assessments, access arrangements for international examinations, behaviour monitoring, daily reporting, and inclusion of the ASDAN programme.
            </p>
          </div>
          <div>
            <img src="https://i.pinimg.com/736x/c9/79/32/c97932adbeb6d0e576bc6a564a3621b8.jpg" alt="Full Support" className="w-full max-w-md mx-auto" />
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnrqxnTEexEC6xZfSLBZp77WH44me0IJYgPb3LpQw72tGbB9qlJKpr1ZGjmvAs" alt="ASDAN" className="w-full max-w-md mx-auto" />
          </div>
          <div className="order-1 lg:order-2 space-y-6">
            <h2 className="text-3xl text-[#0A1F44]">ASDAN</h2>
            <p className="text-[#0A1F44]/75 leading-relaxed">
              ASDAN is a UK-based education charity and awarding body that provides programmes to more than 30 countries and territories across the world. Their courses equip learners to thrive in 21st Century education, work and life. Temple School SEN Department now offers all courses available of the ASDAN international platform.
            </p>
            <p className="text-[#0A1F44]/75 leading-relaxed">
              These courses are geared for children and adults with a wide range of abilities and cater for multiple types of support requirements. The focus is on showing what the student CAN do and highlighting their strengths. Challenges and tasks tend to be more practical, but cover a range of topics, including maths, science, language, social science, vocational training, and life skills acquisition.
            </p>
          </div>
        </div>
      </section>

      <Stats />
      <Affiliates />
      <VisitBanner />
    </div>
  )
}