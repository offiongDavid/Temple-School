import { ShieldCheck, Sprout, Users, CheckCircle2, MessageCircle, Heart, UsersRound, Sun } from 'lucide-react'
import Stats from '../components/shared/Stats'
import Affiliates from '../components/shared/Affiliates'
import VisitBanner from '../components/shared/VisitBanner'

export default function Boarding() {
  return (
    <div className="bg-[#F8F6F1]">
      {/* ========== HEADER ========== */}
      <section className="pt-20 pb-10 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block text-xs uppercase tracking-[0.25em] font-semibold text-[#D4AF37] mb-4">
            Life at Temple
          </span>
          <h1 className="text-3xl md:text-5xl font-semibold text-[#0A1F44] leading-tight">
            Boarding at Temple School
          </h1>
          <div className="w-16 h-1 bg-[#D4AF37] mx-auto mt-6 rounded-full" />
          <p className="max-w-2xl mx-auto mt-5 text-[#0A1F44]/75 text-sm md:text-base leading-7">
            A welcoming environment where students develop independence, build lasting friendships, and grow with confidence.
          </p>
        </div>
      </section>

      {/* ========== VIDEO ========== */}
      <section className="px-4 md:px-8 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-[#0A1F44]">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="w-full h-[320px] sm:h-[420px] md:h-[560px] object-cover"
            >
              <source src="https://ik.imagekit.io/ddusctmqi/Temple_Hero_Videos/Secondary_1.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44]/85 via-[#0A1F44]/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
              <span className="inline-block text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold mb-3">
                A Home Away From Home
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-5xl text-white font-semibold max-w-3xl leading-tight">
                A Place to Belong, Grow and Thrive
              </h2>
              <p className="text-white/90 text-sm md:text-base mt-4 max-w-xl leading-7">
                More than a place to stay, boarding provides an environment where students develop confidence, responsibility, and a strong sense of community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== EXPERIENCE ========== */}
      <section className="bg-white py-16 md:py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                The Boarding Experience
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[#0A1F44] mt-4 mb-6 leading-tight">
                A Supportive Environment Beyond the Classroom
              </h2>
              <div className="space-y-4 text-[#0A1F44]/80 leading-7">
                <p>Boarding at Temple School is designed to support students beyond their academic journey. It provides an environment where learning, personal development, and everyday experiences come together.</p>
                <p>Through shared experiences and a sense of community, students have opportunities to develop independence, practise responsibility, build friendships, and learn to appreciate the needs of others.</p>
                <p>With guidance from supportive staff, students are encouraged to grow in confidence, develop positive habits, and approach new experiences with maturity.</p>
              </div>
              <div className="mt-8 border-l-4 border-[#D4AF37] pl-5">
                <p className="text-[#0A1F44] font-medium">
                  A community that encourages students to become confident, independent, and responsible individuals.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl">
              <img
                src="https://i.pinimg.com/736x/24/e2/98/24e298733e8d37c790e02c56c27b9b31.jpg"
                alt="Students at Temple School"
                className="w-full h-[320px] sm:h-[420px] lg:h-[500px] object-cover"
              />
            </div>
          </div>

          {/* Values Cards */}
          <div className="mt-24">
            <div className="max-w-2xl mx-auto text-center mb-12">
              <span className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">Life Together</span>
              <h2 className="text-2xl md:text-4xl font-semibold text-[#0A1F44] mt-4">What Makes Boarding Meaningful?</h2>
              <p className="text-[#0A1F44]/75 mt-4 leading-7">
                Everyday boarding experiences can help students develop important life skills while building positive relationships and a stronger sense of belonging.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: ShieldCheck, title: 'Care and Wellbeing', desc: 'A supportive atmosphere where students are encouraged to develop positive relationships, feel a sense of belonging, and seek guidance when they need it.' },
                { icon: Sprout, title: 'Independence and Growth', desc: 'Boarding encourages students to take responsibility, develop organisational skills, make thoughtful decisions, and become more confident in everyday life.' },
                { icon: Users, title: 'Friendship and Community', desc: 'Living and learning alongside others helps students practise cooperation, respect different perspectives, and build meaningful friendships.' },
              ].map((item, i) => (
                <div key={i} className="bg-[#F8F6F1] p-8 rounded-2xl">
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#D4AF37]/10 mb-6">
                    <item.icon className="w-6 h-6 text-[#0A1F44]" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#0A1F44] mb-3">{item.title}</h3>
                  <p className="text-sm text-[#0A1F44]/75 leading-7">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Personal Development */}
          <div className="mt-24 grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">Growing Every Day</span>
              <h2 className="text-2xl md:text-4xl font-semibold text-[#0A1F44] mt-4 leading-tight">Learning Life Skills That Last</h2>
              <div className="w-16 h-1 bg-[#D4AF37] mt-6 rounded-full" />
              <p className="text-[#0A1F44]/75 leading-7 mt-6">
                Boarding provides opportunities to practise the skills that help students navigate school life and prepare for greater independence as they grow.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {[
                { icon: CheckCircle2, title: 'Responsibility', desc: 'Developing an understanding of personal responsibilities, routines, and consideration for others.' },
                { icon: MessageCircle, title: 'Communication and Respect', desc: 'Learning to communicate thoughtfully, cooperate with others, and appreciate different perspectives.' },
                { icon: Heart, title: 'Confidence and Belonging', desc: 'Building confidence through shared experiences, positive relationships, and participation in the school community.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-5 items-start bg-[#F8F6F1] rounded-xl p-6">
                  <div className="shrink-0 w-11 h-11 rounded-full bg-[#0A1F44]/5 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-[#0A1F44]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0A1F44] mb-1">{item.title}</h3>
                    <p className="text-sm text-[#0A1F44]/75 leading-7">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Community */}
          <div className="mt-24 bg-[#0A1F44] rounded-3xl overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <span className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">Shared Experiences</span>
                <h2 className="text-2xl md:text-4xl text-white font-semibold mt-4 leading-tight">A Community Beyond the Classroom</h2>
                <p className="text-white/80 leading-7 mt-6">
                  Boarding life is about more than academic routines. It also creates opportunities for students to learn from one another, participate in shared activities, and develop a stronger appreciation for teamwork and community living.
                </p>
                <p className="text-white/80 leading-7 mt-4">
                  Through school activities, enrichment opportunities, and everyday interactions, students can explore their interests while developing skills that contribute to their personal growth.
                </p>
              </div>
              <div className="relative min-h-[280px] bg-[#0A1F44]/80 flex items-center justify-center p-10">
                <div className="text-center max-w-xs">
                  <UsersRound className="w-14 h-14 text-[#D4AF37] mx-auto mb-6" />
                  <p className="text-white text-xl md:text-2xl font-semibold leading-relaxed">
                    Growing Together.
                    <span className="block text-[#D4AF37]">Belonging Together.</span>
                  </p>
                  <p className="text-white/70 text-sm leading-7 mt-4">
                    Building relationships, responsibility, and a lasting sense of community.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Closing */}
          <div className="max-w-3xl mx-auto text-center mt-20">
            <Sun className="w-8 h-8 text-[#D4AF37] mx-auto mb-6" />
            <h2 className="text-2xl md:text-3xl font-semibold text-[#0A1F44]">A Foundation for the Future</h2>
            <p className="text-[#0A1F44]/75 leading-7 mt-4">
              A positive boarding experience can help students develop the confidence, independence, consideration, and sense of responsibility that support them throughout their educational journey.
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