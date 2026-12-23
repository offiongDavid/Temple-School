import { useState, useEffect } from 'react'
import Stats from '../../components/shared/Stats'
import Affiliates from '../../components/shared/Affiliates'
import VisitBanner from '../../components/shared/VisitBanner'

const API_URL = 'https://sheetdb.io/api/v1/flf4gxij1zvsp'

export default function Events() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch(API_URL)
        const data = await res.json()

        const formatted = data.map(e => ({
          title: e.title || 'No Title',
          date: e.date || '',
          image: e.image || 'https://via.placeholder.com/400',
          description: e.description || '',
          status: (e.status || '').toLowerCase().trim()
        }))

        setEvents(formatted)
      } catch (error) {
        console.error('Error fetching events:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [])

  const upcoming = events.filter(e => e.status === 'upcoming')
  const past = events.filter(e => e.status === 'past')

  const openModal = (event) => setSelected(event)
  const closeModal = () => setSelected(null)

  return (
    <div className="bg-white">
      {/* Banner */}
      <section
        className="relative py-10 md:py-30 overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('https://www.templeschoolng.com/wp-content/uploads/2026/05/DSC_0220-1-scaled.jpg')" }}
      >
        <div className="absolute inset-0 bg-[#0A1F44]/65" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15),transparent_65%)]" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-semibold text-white mb-4">Events</h1>
          <div className="h-1 w-16 bg-[#D4AF37] mx-auto" />
        </div>
      </section>

      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#0A1F44]">School Events</h2>
          <p className="text-[#D4AF37] mt-2">Stay updated with our activities</p>
        </div>

        {loading ? (
          <p className="text-center text-[#0A1F44]/70">Loading events...</p>
        ) : (
          <>
            {/* Upcoming */}
            <div className="mb-20">
              <h3 className="text-2xl font-semibold text-[#0A1F44] mb-8">Upcoming Events</h3>
              {upcoming.length === 0 ? (
                <p className="text-[#0A1F44]/60">No upcoming events</p>
              ) : (
                <div className="grid md:grid-cols-3 gap-8">
                  {upcoming.map((event, i) => (
                    <div
                      key={i}
                      onClick={() => openModal(event)}
                      className="bg-white rounded-xl overflow-hidden shadow group cursor-pointer"
                    >
                      <div className="relative overflow-hidden">
                        <img src={event.image} alt={event.title} className="w-full h-56 object-cover group-hover:scale-110 transition duration-500" />
                        <span className="absolute top-3 left-3 bg-[#D4AF37] text-[#0A1F44] text-xs px-3 py-1 rounded-full font-medium">
                          Upcoming
                        </span>
                      </div>
                      <div className="p-5">
                        <h3 className="text-[#0A1F44] font-semibold text-lg">{event.title}</h3>
                        <p className="text-[#D4AF37] text-sm mt-1">{event.date}</p>
                        <p className="text-[#0A1F44]/70 text-sm mt-3 line-clamp-2">{event.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Past */}
            <div>
              <h3 className="text-2xl font-semibold text-[#0A1F44] mb-8">Past Events</h3>
              {past.length === 0 ? (
                <p className="text-[#0A1F44]/60">No past events</p>
              ) : (
                <div className="grid md:grid-cols-3 gap-8">
                  {past.map((event, i) => (
                    <div
                      key={i}
                      onClick={() => openModal(event)}
                      className="bg-white rounded-xl overflow-hidden shadow group cursor-pointer"
                    >
                      <div className="relative overflow-hidden">
                        <img src={event.image} alt={event.title} className="w-full h-56 object-cover group-hover:scale-110 transition duration-500" />
                        <span className="absolute top-3 left-3 bg-gray-400 text-white text-xs px-3 py-1 rounded-full font-medium">
                          Past
                        </span>
                      </div>
                      <div className="p-5">
                        <h3 className="text-[#0A1F44] font-semibold text-lg">{event.title}</h3>
                        <p className="text-[#D4AF37] text-sm mt-1">{event.date}</p>
                        <p className="text-[#0A1F44]/70 text-sm mt-3 line-clamp-2">{event.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </section>

      {/* Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-6" onClick={closeModal}>
          <div className="bg-white max-w-2xl w-full rounded-xl overflow-hidden relative" onClick={(e) => e.stopPropagation()}>
            <button onClick={closeModal} className="absolute top-3 right-3 bg-[#0A1F44] text-white px-3 py-1 rounded text-sm">
              ✕
            </button>
            <img src={selected.image} alt={selected.title} className="w-full h-64 object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-[#0A1F44]">{selected.title}</h3>
              <p className="text-[#D4AF37] mt-1">{selected.date}</p>
              <p className="text-[#0A1F44]/70 mt-4">{selected.description}</p>
            </div>
          </div>
        </div>
      )}

      <Stats />
      <Affiliates />
      <VisitBanner />
    </div>
  )
}