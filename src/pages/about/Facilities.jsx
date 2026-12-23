import Stats from '../../components/shared/Stats'
import Affiliates from '../../components/shared/Affiliates'
import VisitBanner from '../../components/shared/VisitBanner'
import { useState } from 'react'


const facilities = [
    { src: 'https://ik.imagekit.io/u9vfp7lad/DSC_3017%20(1).JPG', title: 'Computer Labs', category: 'secondary college' },
    { src: 'https://ik.imagekit.io/u9vfp7lad/IMG_9689.JPG', title: 'Swimming Pools', category: 'early primary' },
    { src: 'https://ik.imagekit.io/ddusctmqi/DSC_7694.JPG', title: 'Cisco Teleconferencing Lab', category: 'secondary college' },
    { src: 'https://www.templeschoolng.com/wp-content/uploads/2026/04/IMG_2511-scaled.jpg', title: 'Girls Hostel', category: 'secondary' },
    { src: 'https://www.templeschoolng.com/wp-content/uploads/2026/04/P8630201-scaled.jpg', title: 'Biology Lab', category: 'all' },
    { src: 'https://www.templeschoolng.com/wp-content/uploads/2026/04/IMG_2643-scaled.jpg', title: 'Hostel Facilities', category: 'secondary' },
    { src: 'https://ik.imagekit.io/u9vfp7lad/P8630173%20(1).JPG', title: 'Science Lab', category: 'secondary college' },
    { src: 'https://ik.imagekit.io/ddusctmqi/P8630144.JPG', title: 'Library', category: 'primary secondary' },
    { src: 'https://www.templeschoolng.com/wp-content/uploads/2026/05/P8630194-scaled.jpg', title: 'Sickbay', category: 'all secondary' },
]


export default function Facilities() {
    const [filter, setFilter] = useState('all')

    const filtered = facilities.filter(item =>
        filter === 'all' || item.category.includes(filter)
    )
    return (
        <div className="bg-white">
            {/* ========== HERO BANNER ========== */}
            <section
                className="relative py-10 md:py-30 overflow-hidden bg-cover bg-center"
                style={{ backgroundImage: "url('https://ik.imagekit.io/u9vfp7lad/P8720983.JPG?updatedAt=1776460559120')" }}
            >
                <div className="absolute inset-0 bg-[#0A1F44]/65" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.12),transparent_65%)]" />

                <div className="relative max-w-4xl mx-auto px-6 text-center">
                    <h1 className="text-4xl md:text-6xl font-semibold text-white mb-4">
                        Our Facilities
                    </h1>
                    <div className="h-1 w-16 bg-[#D4AF37] mx-auto" />
                </div>
            </section>

            {/* ========== MAIN CONTENT ========== */}
            <section className="py-20 md:py-28 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    {/* Header */}
                    <div className="max-w-3xl mb-12 md:mb-16">
                        <span className="inline-block px-4 py-1.5 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-semibold tracking-wide mb-4">
                            TEMPLE SCHOOL FACILITIES
                        </span>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl leading-tight text-[#0A1F44] font-semibold">
                            Beyond the Classroom: Where Learning Thrives
                        </h2>
                        <p className="mt-4 text-[#0A1F44]/80 text-lg">
                            Inspiring environments designed to spark curiosity, ignite potential, and fuel student success.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                        {/* IMAGE */}
                        <div className="lg:col-span-5">
                            <div className="relative rounded-3xl overflow-hidden shadow-xl">
                                <img
                                    src="https://ik.imagekit.io/u9vfp7lad/P8630173%20(1).JPG?updatedAt=1776457785101"
                                    alt="Temple School Campus"
                                    className="w-full h-[420px] md:h-[520px] object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44]/60 to-transparent" />
                                <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-md rounded-2xl p-5">
                                    <h4 className="text-[#0A1F44] font-semibold mb-1">Inspiring environments designed for excellence</h4>
                                    <p className="text-[#0A1F44]/70 text-sm">A future-focused campus built to nurture innovation, creativity, and lifelong learning.</p>
                                </div>
                            </div>
                        </div>

                        {/* CONTENT */}
                        <div className="lg:col-span-7 space-y-10">
                            <div className="space-y-5 text-[#0A1F44]/85 leading-relaxed">
                                <p>
                                    At Temple School, we believe that an exceptional education blossoms far beyond the pages of textbooks. Our philosophy is rooted in cultivating inspiring environments that spark curiosity, ignite potential, and fuel the individual success of every student.
                                </p>
                                <p>
                                    We view our campus not merely as bricks and mortar, but as a <span className="font-semibold text-[#0A1F44]">dynamic launchpad for discovery</span>. By investing in world-class facilities, we ensure our students have the tools they need to transition from learners to leaders.
                                </p>
                            </div>

                            {/* Learning Environments */}
                            <div className="bg-[#F8F6F1] rounded-3xl p-6 md:p-8">
                                <h3 className="text-2xl text-[#0A1F44] font-semibold mb-6">Our Learning Environments</h3>
                                <div className="grid sm:grid-cols-2 gap-5">
                                    {[
                                        { title: 'Modern Classrooms', desc: 'Bright, airy, and equipped with integrated technology for collaborative learning.' },
                                        { title: 'Specialized Studios', desc: 'Creative spaces for arts and music under expert guidance.' },
                                        { title: 'Advanced Science Labs', desc: 'Hands-on laboratories that bring science to life.' },
                                        { title: 'Athletic & Recreational Spaces', desc: 'Balanced development through sports and recreation.' },
                                    ].map((item, i) => (
                                        <div key={i} className="bg-white rounded-2xl p-5 border border-gray-100">
                                            <h4 className="text-[#0A1F44] font-semibold mb-2">{item.title}</h4>
                                            <p className="text-[#0A1F44]/70 text-sm leading-relaxed">{item.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Commitment */}
                            <div className="bg-[#0A1F44] rounded-3xl p-6 md:p-8 text-white">
                                <span className="inline-block text-xs tracking-widest uppercase text-[#D4AF37] font-semibold mb-3">
                                    Excellence & Innovation
                                </span>
                                <h3 className="text-2xl md:text-3xl font-semibold mb-4">A Commitment to Excellence</h3>
                                <p className="text-white/80 leading-relaxed mb-3">
                                    Our facilities are a physical manifestation of our commitment to your child’s future. Every space is designed to support academic excellence.
                                </p>
                                <p className="text-white/80 leading-relaxed">
                                    We invite you to explore a campus where <span className="text-[#D4AF37] font-semibold">innovation meets inspiration</span>.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            <section className="bg-[#F8F6F1] py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-5 sm:px-8">
                    <div className="text-center mb-14">
                        <p className="uppercase tracking-[0.25em] text-xs text-[#D4AF37] font-semibold mb-4">
                            Our Facilities
                        </p>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-[#0A1F44]">
                            Explore Our Learning Spaces
                        </h2>
                    </div>

                    {/* Filter Buttons */}
                    <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-14">
                        {['all', 'early', 'primary', 'secondary', 'college'].map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-5 py-2 rounded-full text-sm font-medium transition ${filter === cat
                                        ? 'bg-[#0A1F44] text-white'
                                        : 'bg-white text-[#0A1F44] border border-gray-200 hover:border-[#0A1F44]'
                                    }`}
                            >
                                {cat.charAt(0).toUpperCase() + cat.slice(1)}
                            </button>
                        ))}
                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
                        {filtered.map((item, i) => (
                            <div key={i} className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-white shadow-sm">
                                <img
                                    src={item.src}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                                    loading="lazy"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                <div className="absolute bottom-0 left-0 right-0 p-4 text-white translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                    <p className="font-semibold">{item.title}</p>
                                </div>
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