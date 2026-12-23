import { useEffect, useState } from 'react'
import Stats from '../../../components/shared/Stats'

const VIDEO_API = 'https://sheetdb.io/api/v1/6gimqmastt0d8'

function extractVideoId(url) {
  if (!url) return ''
  const regExp = /^.*(?:youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|shorts\/)([^#&?]*).*/
  const match = url.trim().match(regExp)
  return match && match[1].length === 11 ? match[1] : ''
}

export default function VideoGallery() {
  const [videos, setVideos] = useState([])
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    fetch(VIDEO_API)
      .then(res => res.json())
      .then(data => {
        const formatted = data.map(v => ({
          title: v.title,
          date: v.date,
          description: v.description,
          videoId: extractVideoId(v.videoUrl),
        })).filter(v => v.videoId)
        setVideos(formatted)
      })
      .catch(err => console.error(err))
  }, [])

  return (
    <div className="bg-white min-h-screen">
      {/* HEADER */}
      <section className="text-center py-16 md:py-20">
        <p className="text-[#D4AF37] uppercase tracking-widest text-sm">
          SOME MOMENTS - TEMPLE SCHOOL, LAGOS
        </p>
        <h1 className="text-4xl md:text-5xl text-[#0A1F44] font-bold mt-4">
          ALL VIDEO GALLERIES
        </h1>
        <div className="mt-8 flex justify-center">
          <div className="animate-bounce">
            <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      {/* GRID */}
      <section className="bg-[#F8F6F1] py-16 px-6">
        <div id="videoGrid" className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {videos.map((video, i) => (
            <div
              key={i}
              onClick={() => setSelected(video)}
              className="cursor-pointer group bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition"
            >
              <div className="relative">
                <img
                  src={`https://i.ytimg.com/vi/${video.videoId}/maxresdefault.jpg`}
                  onError={(e) => {
                    e.target.src = `https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`
                  }}
                  alt={video.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-4">
                <h3 className="text-[#0A1F44] font-semibold">{video.title}</h3>
                <p className="text-[#D4AF37] text-sm mt-1">{video.date}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MODAL */}
      {selected && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-3xl rounded-xl overflow-hidden relative">
            <button
              onClick={() => setSelected(null)}
              className="absolute top-3 right-3 text-white bg-[#0A1F44] px-3 py-1 rounded z-10"
            >
              ✕
            </button>

            <div className="aspect-video">
              <iframe
                src={`https://www.youtube.com/embed/${selected.videoId}?autoplay=1`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title={selected.title}
              />
            </div>

            <div className="p-4">
              <h3 className="text-[#0A1F44] font-semibold text-lg">{selected.title}</h3>
              <p className="text-gray-600 text-sm mt-1">{selected.description}</p>
              <p className="text-[#D4AF37] text-sm mt-2">{selected.date}</p>
            </div>
          </div>
        </div>
      )}
      <Stats />
    </div>
  )
}