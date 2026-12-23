import { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import Stats from '../../../components/shared/Stats'

const API_URL = 'https://sheetdb.io/api/v1/vt0ab05suj8o3'

export default function ImageGallery() {
  const [albums, setAlbums] = useState([])
  const [category, setCategory] = useState('all')
  const [type, setType] = useState('all')
  const [selectedAlbum, setSelectedAlbum] = useState(null)

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        const formatted = data.map(item => ({
          title: item.title,
          date: item.date,
          category: item.category,
          type: item.type,
          coverImage: item.coverImage,
          albumImages: item.images ? item.images.split(',').map(i => i.trim()).filter(Boolean) : [],
        }))
        setAlbums(formatted)
      })
      .catch(err => console.error(err))
  }, [])

  const filtered = albums.filter(a => {
    const categoryMatch = category === 'all' || a.category === category
    const typeMatch = type === 'all' || a.type === type
    return categoryMatch && typeMatch
  })

  return (
    <div className="bg-white min-h-screen">
      {/* HEADER */}
      <section className="text-center py-16 md:py-20 relative">
        <p className="text-[#D4AF37] uppercase tracking-widest text-sm">
          SOME MOMENTS - TEMPLE SCHOOL, LAGOS
        </p>
        <h1 className="text-4xl md:text-5xl text-[#0A1F44] font-bold mt-4">
          ALL IMAGE GALLERIES
        </h1>

        {/* Black bouncing arrow pointing down at filters */}
        <div className="mt-8 flex justify-center">
          <div className="animate-bounce">
            <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      {/* CATEGORY FILTERS */}
      <section className="flex flex-wrap justify-center gap-3 px-4 mb-6">
        {['all', 'Early Years', 'Primary', 'Secondary', 'College'].map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition ${
              category === cat
                ? 'bg-[#0A1F44] text-white'
                : 'bg-gray-100 text-[#0A1F44] hover:bg-gray-200'
            }`}
          >
            {cat === 'all' ? 'All' : cat}
          </button>
        ))}
      </section>

      {/* TYPE FILTERS */}
      <section className="flex flex-wrap justify-center gap-3 px-4 mb-12">
        {['all', 'Events', 'Facilities', 'Normal Session'].map(t => (
          <button
            key={t}
            onClick={() => setType(t)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition ${
              type === t
                ? 'bg-[#0A1F44] text-white'
                : 'bg-gray-100 text-[#0A1F44] hover:bg-gray-200'
            }`}
          >
            {t === 'all' ? 'All Types' : t}
          </button>
        ))}
      </section>

      {/* GRID — more realistic album cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-6 pb-20 max-w-7xl mx-auto">
        {filtered.map((album, i) => (
          <div
            key={i}
            onClick={() => setSelectedAlbum(album)}
            className="cursor-pointer group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={album.coverImage}
                alt={album.title}
                className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition" />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-[#0A1F44]">{album.title}</h3>
              <p className="text-sm text-[#0A1F44]/60 mt-1">{album.date}</p>
              <p className="text-xs text-[#0A1F44]/50 mt-1">{album.albumImages.length} photos</p>
            </div>
          </div>
        ))}
      </section>

      {/* MODAL with smaller arrows */}
      {selectedAlbum && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-4xl rounded-2xl p-6 relative">
            <button
              onClick={() => setSelectedAlbum(null)}
              className="absolute right-5 top-4 text-3xl text-gray-500 hover:text-black z-10"
            >
              ×
            </button>
            <h2 className="text-xl font-bold text-[#0A1F44] mb-4 pr-10">{selectedAlbum.title}</h2>

            <Swiper
              modules={[Navigation, Pagination]}
              navigation={{
                nextEl: '.swiper-button-next-custom',
                prevEl: '.swiper-button-prev-custom',
              }}
              pagination={{ clickable: true }}
              className="w-full h-[420px] rounded-xl overflow-hidden relative"
            >
              {selectedAlbum.albumImages.map((src, i) => (
                <SwiperSlide key={i}>
                  <img src={src} alt="" className="w-full h-full object-contain bg-black" />
                </SwiperSlide>
              ))}

              {/* Custom smaller arrows */}
              <div className="swiper-button-prev-custom absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 bg-black/70 text-white rounded-full flex items-center justify-center cursor-pointer hover:bg-black transition">
                ‹
              </div>
              <div className="swiper-button-next-custom absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 bg-black/70 text-white rounded-full flex items-center justify-center cursor-pointer hover:bg-black transition">
                ›
              </div>
            </Swiper>
          </div>
        </div>
      )}

      <Stats />
    </div>
  )
}