import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
import { GraduationCap, School, ShieldCheck, Award, MonitorSmartphone } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import Stats from '../components/shared/Stats'
import Affiliates from '../components/shared/Affiliates'
import VisitBanner from '../components/shared/VisitBanner'


export default function Home() {
  const [category, setCategory] = useState('parents')
  const [lightbox, setLightbox] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [currentHero, setCurrentHero] = useState(0)
const [email, setEmail] = useState('')
const [subscribed, setSubscribed] = useState(false)

  const heroImages = [
    'https://ik.imagekit.io/u9vfp7lad/P8570653%20(1).webp', // replace with your images
    'https://ik.imagekit.io/u9vfp7lad/DSC_0760.jpeg',
    'https://ik.imagekit.io/u9vfp7lad/DSC_3590%20(2).webp',
  ]

  useEffect(() => {
    // Hero slider
    const timer = setInterval(() => {
      setCurrentHero(prev => (prev + 1) % heroImages.length)
    }, 6000)

    // Welcome section animations
    const ctx = gsap.context(() => {
      gsap.from('.welcome-image', {
        scrollTrigger: {
          trigger: '.welcome-image',
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
        x: -50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      })

      gsap.from('.welcome-content', {
        scrollTrigger: {
          trigger: '.welcome-content',
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
        x: 50,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: 'power3.out',
      })

    })

    return () => {
      clearInterval(timer)
      ctx.revert() // proper cleanup
    }
  }, [])

  const newsItems = [
    {
      title: 'Temple School Wins 1st Place at 2026 Private School Games Basketball Competition',
      date: 'March 2026',
      link: 'https://www.instagram.com/p/XXXX/', // replace with real IG link
      
    },
    {
      title: 'Temple School Hosts Autism Awareness Picnic 2026 in Collaboration with Greenwood House School',
      date: 'April 4, 2026',
      link: 'https://www.instagram.com/p/YYYY/',
   
    },
    {
      title: 'Temple School Shines at Sixth-Form Games Lagos 2025',
      date: 'November 2025',
      link: 'https://www.instagram.com/p/ZZZZ/',
      // image: 'https://your-image-url.jpg',
    },
  ]

  const features = [
    { icon: GraduationCap, title: 'Exceptional Faculty', desc: 'Our team consists of highly qualified, expert educators committed to unlocking each student’s full potential.' },
    { icon: School, title: 'Modern Learning Environments', desc: 'State-of-the-art facilities, advanced laboratories, and innovative classrooms designed to inspire learning.' },
    { icon: ShieldCheck, title: 'Character & Integrity', desc: 'We instill discipline, ethics, and strong moral values that shape responsible global citizens.' },
    { icon: Award, title: 'Proven Academic Excellence', desc: 'A strong track record of outstanding results preparing students for top universities worldwide.' },
    { icon: MonitorSmartphone, title: 'Future-Ready Tech Integration', desc: 'Cutting-edge digital tools are embedded into learning to prepare students for tomorrow’s world.' },
  ]

  const testimonials = {
    parents: [
      { text: 'The academic structure is well-organized, and the discipline instilled in students is commendable. My child has become more focused, responsible, and motivated since joining.', name: 'Mr. Yusuf' },
      { text: 'This school has truly transformed my child’s confidence and attitude toward learning. The difference we’ve seen at home has been incredible, and we’re genuinely grateful for the care and attention given to each student.', name: 'Mrs. Adewale' },
      { text: 'The teachers here are not only supportive but deeply committed to every child’s progress. You can tell they genuinely care, and that makes a huge difference in how children grow both academically and personally.', name: 'Mr. Okafor' },
      { text: 'The teachers here are not only supportive but deeply committed to every child’s progress. You can tell they genuinely care, and that makes a huge difference in how children grow both academically and personally.', name: 'Mr. Okafor' },
      { text: 'The teachers here are not only supportive but deeply committed to every child’s progress. You can tell they genuinely care, and that makes a huge difference in how children grow both academically and personally.', name: 'Mr. Okafor' },
    ],
    students: [
      { text: 'I really enjoy being in this school because the teachers make learning interesting and easy to understand.', name: 'Chinedu' },
      { text: 'I’ve made amazing friends here, and everyone is very friendly.', name: 'Aisha' },
    ]
  }

  const tourImages = [
    'https://ik.imagekit.io/u9vfp7lad/DSC_7582.JPG?updatedAt=1776981873208',
    'https://www.templeschoolng.com/wp-content/uploads/2026/05/Suared-13.jpg',
    'https://www.templeschoolng.com/wp-content/uploads/2026/05/Suared-4-1.jpg',
    'https://www.templeschoolng.com/wp-content/uploads/2026/05/DSC_9446_1-scaled.jpg',
    'https://www.templeschoolng.com/wp-content/uploads/2026/05/Suared-14-3-1.jpg',
    'https://www.templeschoolng.com/wp-content/uploads/2026/05/Suared-14-4-1.jpg',
    'https://www.templeschoolng.com/wp-content/uploads/2026/05/Suared-11.jpg',
    'https://www.templeschoolng.com/wp-content/uploads/2026/05/Suared-9-1.jpg',
  ]

  return (
    <div className="bg-[#F8F6F1] text-navy">
      {/* ========== HERO ========== */}
      <section className="relative min-h-screen bg-[#071529] overflow-hidden">
        {/* Background Images with smooth crossfade */}
        {heroImages.map((src, i) => (
          <img
            key={i}
            src={src}
            alt="Temple School Students"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1500ms] ease-in-out ${i === currentHero ? 'opacity-100' : 'opacity-0'
              }`}
          />
        ))}

        {/* Dark gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071529]/95 via-[#071529]/75 to-[#071529]/40" />

        {/* Content */}
        <div className="relative z-10 min-h-screen max-w-7xl mx-auto px-6 flex items-center">
          <div className="max-w-xl text-white">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-xs uppercase tracking-widest text-[#D4AF37] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
              Dear Parents & Guardians
            </div>

            {/* Heading */}
            <h1 className="text-5xl md:text-7xl font-bold leading-[0.95] tracking-tight">
              Inspiring<br />
              <span className="text-[#D4AF37]">Future</span><br />
              Leaders
            </h1>

            {/* Description */}
            <p className="mt-6 text-lg text-gray-200 max-w-md leading-relaxed">
              Temple School provides a world-class learning experience focused on excellence, innovation, creativity, and character development for every child.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="px-7 py-3 bg-[#D4AF37] text-[#071529] font-semibold rounded-full hover:bg-[#D4AF37]/90 transition shadow-lg"
              >
                Enrol Now
              </Link>
              <button
                onClick={() => setShowModal(true)}
                className="px-7 py-3 border border-white/30 text-white rounded-full hover:bg-white/10 backdrop-blur-sm transition"
              >
                Visit Campus
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========== WELCOME ========== */}
      <section className="py-24 px-6 bg-[#F8F6F1]">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-15 items-center">

            {/* Image - Left */}
            <div className="welcome-image">
              <img
                src="https://ik.imagekit.io/u9vfp7lad/WhatsApp%20Image%202025-08-27%20at%2015.02.45_59d79399.jpg?updatedAt=1777036560119" // replace with real image
                alt="Temple School Students"
                className="w-full rounded-2xl shadow-xl object-cover aspect-[4/5]"
              />
            </div>

            {/* Content - Right */}
            <div className="welcome-content space-y-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                Welcome to
              </p>

              <h2 className="text-4xl md:text-5xl font-bold text-[#0A1F44] leading-tight">
                Temple School
              </h2>

              <p className="text-[#004A7C] font-medium">
                The Temple School Advantage: A Legacy of Excellence Across Lagos
              </p>

              <div className="space-y-4 text-gray-700 leading-relaxed text-justify">
                <p>
                  Temple School is more than just an educational institution; it is a premier network of academic excellence strategically positioned across the heart of Lagos.
                </p>
                <p>
                  Operating from four distinct, state-of-the-art campuses located in Ilupeju, Ikeja, and Allen Avenue, we offer a seamless and all-inclusive educational journey designed to empower students from their very first steps through to young adulthood.
                </p>
              </div>

              {/* Structured info blocks */}
              <div className="grid sm:grid-cols-2 gap-6 pt-4 border-t border-gray-200">
                <div>
                  <h4 className="font-semibold text-[#0A1F44] mb-1">Early Years & Primary</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Nestled in a calm residential environment, our Ilupeju campuses nurture curiosity, emotional intelligence, literacy, and numeracy skills.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-[#0A1F44] mb-1">Secondary & College</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Our Ikeja & Allen Avenue campuses focus on innovation, leadership, collaboration, and academic excellence for the global stage.
                  </p>
                </div>
              </div>

              <div className="bg-[#0A1F44] text-white px-6 py-5 rounded-xl text-sm">
                Experience the Temple School difference where every campus becomes a gateway to a brighter future.
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ========== ENROL SECTIONS ========== */}
      <section className="py-20 bg-[#F8F6F1]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-xl tracking-widest text-[#0A1F44] font-semibold mb-12">
            ENROL IN OUR SECTIONS
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              {
                name: 'Early Years',
                img: 'https://www.templeschoolng.com/wp-content/uploads/2026/04/Joel-Nwaoha-scaled.jpg',
                link: '/learning/early-years',
                hoverText: 'A nurturing foundation where young learners explore, discover, and grow through play-based learning.',
              },
              {
                name: 'Primary',
                img: 'https://ik.imagekit.io/u9vfp7lad/Olaedo%20UGWUANYI.jpg?updatedAt=1777023814818',
                link: '/learning/primary',
                hoverText: 'Building strong literacy, numeracy, and character in a supportive and stimulating environment.',
              },
              {
                name: 'Secondary',
                img: 'https://www.templeschoolng.com/wp-content/uploads/2026/05/Joshua-Nadar_a-scaled.jpg',
                link: '/learning/secondary',
                hoverText: 'Challenging academic programmes designed to develop critical thinking and global readiness.',
              },
              {
                name: 'College',
                img: 'https://www.templeschoolng.com/wp-content/uploads/2026/04/DSC_5488-scaled.jpg',
                link: '/learning/college',
                hoverText: 'Equip your child with the knowledge and skills needed for top universities with our Sixth Form College.',
              },
            ].map((item, i) => (
              <Link
                key={i}
                to={item.link}
                className="enrol-card relative rounded-2xl overflow-hidden aspect-[3/4] group block"
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* Title */}
                <div className="absolute bottom-5 left-5 text-white font-semibold text-lg">
                  {item.name}
                </div>

                {/* Hover white box */}
                <div className="absolute inset-0 bg-white/95 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6">
                  <p className="text-sm text-[#0A1F44] text-center leading-relaxed">
                    {item.hoverText}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========== NEWS & EVENTS ========== */}
      <section className="bg-[#F8F6F1] py-20 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Top text */}
          <h2 className="text-center text-2xl md:text-4xl font-semibold text-[#0B1C39] mb-16 leading-snug max-w-3xl mx-auto">
            A leading British International School offering a world-class education in Nigeria.
          </h2>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 items-start">

            {/* Left Box */}
            <div className="bg-[#1E4D8F] text-white p-8 flex flex-col justify-between h-full min-h-[220px] rounded-xl">
              <div>
                <h3 className="text-2xl font-semibold leading-snug">
                  News and<br />Events
                </h3>
              </div>
              <Link to="/events" className="mt-6 inline-flex items-center gap-2 text-sm group">
                View All
                <span className="transform transition group-hover:translate-x-1">→</span>
              </Link>
            </div>

            {/* News Items */}
            <div className="md:col-span-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {newsItems.map((item, i) => (
                <a
                  key={i}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 h-full flex flex-col">
                    {item.image && (
                      <img src={item.image} alt="" className="w-full h-40 object-cover" />
                    )}
                    <div className="p-5 flex-1 flex flex-col">
                      <h4 className="font-semibold text-[#0B1C39] text-sm leading-snug group-hover:text-[#1E4D8F] transition">
                        {item.title}
                      </h4>
                      <p className="text-xs text-gray-500 mt-3">{item.date}</p>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========== VIDEO SECTION ========== */}
      <section className="relative w-full overflow-hidden bg-black">
        <div className="w-full h-[60vh] md:h-[75vh] relative">
          <video
            className="w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          >
            <source
              src="https://ik.imagekit.io/ddusctmqi/Temple_Website_Homepage_Video-copy%20(1).mp4"
              type="video/mp4"
            />
          </video>
          {/* Optional overlay for premium feel */}
          <div className="absolute inset-0 bg-black/20" />
        </div>
      </section>

      {/* ========== CAMPUS TOUR ========== */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-[#D4AF37] text-xs uppercase tracking-widest">Nurturing Future Leaders Through Work and Play</p>
          <h2 className="text-4xl font-bold text-[#0A1F44] mt-2 mb-8">Take a School Tour</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {tourImages.map((src, i) => (
              <img
                key={i}
                src={src}
                alt="Campus"
                className="aspect-square object-cover rounded-lg cursor-pointer hover:opacity-90 transition"
                onClick={() => setLightbox(src)}
              />
            ))}
          </div>
          <Link to="/about/gallery/images" className="inline-block mt-8 px-6 py-2 border border-[#0A1F44] text-[#0A1F44] rounded-full text-sm hover:bg-[#0A1F44] hover:text-white transition">
            View Gallery →
          </Link>
        </div>
      </section>

      {/* ========== WHY CHOOSE US ========== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0A1F44]">
              Why Choose Temple School?
            </h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Empowering every student through a holistic, future-focused education.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div
                key={i}
                className="group bg-[#F8F6F1] hover:bg-white border border-transparent hover:border-gray-100 rounded-2xl p-7 transition-all duration-300 hover:shadow-lg"
              >
                <div className="w-12 h-12 rounded-xl bg-[#0A1F44]/5 flex items-center justify-center mb-5 group-hover:bg-[#D4AF37]/10 transition-colors">
                  <f.icon className="w-6 h-6 text-[#0A1F44] group-hover:text-[#D4AF37] transition-colors" />
                </div>
                <h3 className="text-lg font-semibold text-[#0A1F44] mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ========== NEXT STEPS ========== */}
      <section className="relative py-24 bg-[#0A1F44] text-white overflow-hidden">
        {/* Floating icons / illustrations */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-10 animate-float-slow opacity-20">
            <GraduationCap className="w-16 h-16 text-[#D4AF37]" />
          </div>
          <div className="absolute top-20 right-16 animate-float opacity-15">
            <Award className="w-14 h-14 text-white" />
          </div>
          <div className="absolute bottom-16 left-20 animate-float-delay opacity-20">
            <School className="w-12 h-12 text-[#D4AF37]" />
          </div>
          <div className="absolute bottom-10 right-10 animate-float-slow opacity-10">
            <ShieldCheck className="w-20 h-20 text-white" />
          </div>
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <p className="text-[#D4AF37] text-xs uppercase tracking-widest mb-4">Next Steps</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-5">
            Experience the <span className="text-[#D4AF37]">Temple Difference</span>
          </h2>
          <p className="text-gray-300 leading-relaxed mb-10">
            Join our vibrant community and provide your child with a strong foundation for lifelong success. Discover the campus nearest to you and take the first step toward unlocking your child’s extraordinary potential.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="px-8 py-3.5 bg-[#D4AF37] text-[#0A1F44] font-semibold rounded-full hover:bg-[#D4AF37]/90 transition shadow-lg"
            >
              Enrol Today →
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3.5 border border-white/30 text-white rounded-full hover:bg-white/10 transition"
            >
              Find a Campus →
            </Link>
          </div>
        </div>
      </section>



      {/* ========== TESTIMONIALS ========== */}
      <section className="relative py-24 bg-[#F8F6F1] overflow-hidden">
        {/* Unique floating background illustrations */}
        <div className="absolute inset-0 pointer-events-none opacity-30">
          <div className="absolute top-10 left-10 w-32 h-32 border-2 border-[#D4AF37]/40 rounded-full animate-spin-slow" />
          <div className="absolute bottom-20 right-16 w-24 h-24 border border-[#0A1F44]/20 rounded-full animate-pulse" />
          <div className="absolute top-1/3 right-10 w-16 h-16 bg-[#D4AF37]/10 rounded-full animate-float" />
          <div className="absolute bottom-10 left-1/4 w-20 h-20 border border-[#004A7C]/30 rotate-45 animate-spin-slow" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0A1F44]">
              What Our Community Says
            </h2>
          </div>

          {/* Category tabs */}
          <div className="flex justify-center gap-4 mb-12">
            <button
              onClick={() => setCategory('parents')}
              className={`px-6 py-2 rounded-full text-sm transition ${category === 'parents'
                  ? 'bg-[#0A1F44] text-white'
                  : 'border border-[#0A1F44] text-[#0A1F44] hover:bg-[#0A1F44]/5'
                }`}
            >
              Parents
            </button>
            <button
              onClick={() => setCategory('students')}
              className={`px-6 py-2 rounded-full text-sm transition ${category === 'students'
                  ? 'bg-[#0A1F44] text-white'
                  : 'border border-[#0A1F44] text-[#0A1F44] hover:bg-[#0A1F44]/5'
                }`}
            >
              Students
            </button>
          </div>

          {/* Auto-sliding testimonials — key forces remount on category change */}
          <Swiper
            key={category}
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{ clickable: true }}
            loop={testimonials[category].length > 3}
            className="pb-12"
          >
            {testimonials[category].map((t, i) => (
              <SwiperSlide key={`${category}-${i}`}>
                <div className="bg-white border border-gray-100 p-7 rounded-2xl shadow-sm h-full flex flex-col justify-between min-h-[180px]">
                  <p className="text-sm text-gray-600 leading-relaxed mb-6">
                    “{t.text}”
                  </p>
                  <p className="font-semibold text-[#0A1F44]">{t.name}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>



{/* ========== NEWSLETTER ========== */}
<section className="py-16 sm:py-20 bg-[#0B1C39] relative overflow-hidden">
  <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8">
    {/* CARD */}
    <div className="bg-white/5 backdrop-blur-xl border border-white/10  p-8 sm:p-10 md:p-12 text-center shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
      
      {/* SMALL LABEL */}
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 mb-6">
        <div className="w-2 h-2 rounded-full bg-[#D4AF37]" />
        <p className="uppercase tracking-[0.18em] text-[10px] sm:text-xs text-[#D4AF37] font-semibold">
          Newsletter
        </p>
      </div>

      {/* HEADING */}
      <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-5 leading-tight">
        Stay Updated with <br className="hidden sm:block" />
        <span className="text-[#D4AF37]">Temple School</span>
      </h2>

      {/* TEXT */}
      <p className="text-sm sm:text-base text-white/75 leading-7 max-w-2xl mx-auto mb-8">
        Join our mailing list to receive the latest news, event updates, and academic highlights directly in your inbox.
      </p>

      {/* FORM */}
      {subscribed ? (
        <p className="text-green-300 text-sm mt-5">
          Thanks! Your email client has opened. Please click send to complete subscription.
        </p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            window.location.href = `mailto:info@templeschoolng.com?subject=Newsletter Subscription&body=Please add this email to the Temple School mailing list:%0A%0A${email}`
            setSubscribed(true)
            setEmail('')
          }}
          className="max-w-2xl mx-auto"
        >
          <div className="flex flex-col sm:flex-row gap-3 p-2 rounded-2xl bg-white/5 border border-white/10">
            {/* INPUT */}
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="w-full flex-1 px-5 py-3 rounded-xl bg-[#F8F6F1] text-sm text-gray-800 placeholder:text-gray-500 outline-none"
            />

            {/* BUTTON */}
            <button
              type="submit"
              className="group relative overflow-hidden w-full sm:w-auto px-6 py-3 rounded-xl bg-[#D4AF37] text-[#0B1C39] text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#D4AF37]/20"
            >
              <span className="relative z-10">Subscribe</span>
              {/* HOVER */}
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </button>
          </div>
        </form>
      )}
    </div>
  </div>
</section>



<Stats />

<Affiliates />

<VisitBanner />



      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <img src={lightbox} alt="" className="max-w-5xl max-h-[90vh] object-contain" />
        </div>
      )}


    </div>
  )
}