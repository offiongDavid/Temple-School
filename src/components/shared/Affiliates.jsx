import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

const affiliates = [
  'https://www.templeschoolng.com/wp-content/uploads/2023/09/ts-logo2.png',
  'https://www.templeschoolng.com/wp-content/uploads/2023/09/ts-logo5.png',
  'https://www.templeschoolng.com/wp-content/uploads/2023/09/ts-logo4.png',
  'https://www.templeschoolng.com/wp-content/uploads/2023/09/ts-logo3.png',
  'https://www.templeschoolng.com/wp-content/uploads/2023/02/c43e008e-b110-a6d6-4425-fa446b4e1f89-300x113.jpeg',
  'https://www.templeschoolng.com/wp-content/uploads/2023/10/School-Enterprise-300x97.jpg',
  'https://www.templeschoolng.com/wp-content/uploads/2023/09/ts-logo6.png',
]

export default function Affiliates() {
  return (
    <section className="py-24 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* HEADING */}
        <h2 className="text-3xl md:text-4xl font-semibold text-[#0B1C39] mb-14">
          OUR AFFILIATES
        </h2>

        {/* FADE EDGES */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />

        {/* SWIPER */}
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={2}
          breakpoints={{
            640: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 5 },
          }}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{ clickable: false }}
          loop={true}
          className="pb-14"
      
        >
          {affiliates.map((src, i) => (
            <SwiperSlide key={i} className="flex justify-center items-center">
              <img
                src={src}
                alt="Affiliate"
                className="h-16 md:h-20 object-contain mx-auto"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}