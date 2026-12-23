import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative bg-[#0B1C39] text-white overflow-hidden">
      {/* BACKGROUND IMAGE OVERLAY */}
      <div
        className="absolute inset-0 opacity-10 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://edusko-dev-bucket.s3.eu-north-1.amazonaws.com/1637581682221R-NXH5WoINPL_XLcSlS0kvDg64-nw9pk.png')"
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 py-16">
        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">

          {/* BRANCH 1 */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Temple Early Years</h3>
            <p className="text-sm text-white/80">213 Ikorodu Road, Ilupeju, Lagos</p>
            <a href="#" className="inline-block mt-2 text-[#D4AF37] text-sm hover:underline">Directions →</a>
            <p className="text-sm mt-2">+234 809 520 0447</p>
            <p className="text-sm">info@templeschoolng.com</p>
          </div>

          {/* BRANCH 2 */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Temple Primary School</h3>
            <p className="text-sm text-white/80">1 Temple Drive, Off Olusoji Idowu St, Ilupeju, Lagos</p>
            <a
              href="https://www.google.com/maps/place/1+Temple+Dr,+Ilupeju,+Lagos+102215,+Lagos/@6.5524427,3.3627879,17z"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 text-[#D4AF37] text-sm hover:underline"
            >
              Directions →
            </a>
            <p className="text-sm mt-2">+234 807 087 1467</p>
            <p className="text-sm">info@templeschoolng.com</p>
          </div>

          {/* BRANCH 3 */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Temple Secondary School</h3>
            <p className="text-sm text-white/80">4-6 Odegbami Street, Off Aba Johnston Street, Adeniyi Jones, Ikeja, Lagos</p>
            <a
              href="https://www.google.com/maps/place/Temple+Secondary+School/@6.6160816,3.3464412,17z"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 text-[#D4AF37] text-sm hover:underline"
            >
              Directions →
            </a>
            <p className="text-sm mt-2">+234 908 155 0288</p>
            <p className="text-sm">+234 701 735 9283</p>
            <p className="text-sm">info@templeschoolng.com</p>
          </div>

          {/* BRANCH 4 */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Temple College</h3>
            <p className="text-sm text-white/80">8 Oyediran Close, Opebi, Ikeja, Lagos</p>
            <a
              href="https://www.google.com/maps/place/8+Oyediran+Cl,+Allen,+Ikeja+101233,+Lagos/@6.5971487,3.3544541,17z"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 text-[#D4AF37] text-sm hover:underline"
            >
              Directions →
            </a>
            <p className="text-sm mt-2">+234 909 505 6117</p>
            <p className="text-sm">info@templeschoolng.com</p>
          </div>

          {/* MAP */}
          <div>
            <div className="rounded-lg overflow-hidden aspect-video">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.247990612612!2d3.3444026703268923!3d6.616081607471191!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b93ce1da6ce97%3A0x7a3253802525319c!2sTemple%20Secondary%20School!5e0!3m2!1sen!2sng!4v1778324412324!5m2!1sen!2sng"
                className="w-full h-full border-0"
                title="Temple Secondary School Map"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-white/10 my-10" />

        {/* BOTTOM BAR */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-white/70">
            © Temple School 2026 | All Rights Reserved | Legal Notice
          </p>

          {/* SOCIALS */}
          <div className="flex gap-5 text-xl">
            <a href="https://www.facebook.com/TempleSchool" target="_blank" rel="noopener noreferrer" className="hover:text-[#D48821] transition">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="https://twitter.com/TempleSchools" target="_blank" rel="noopener noreferrer" className="hover:text-[#D48821] transition">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="https://www.instagram.com/templeschools/" target="_blank" rel="noopener noreferrer" className="hover:text-[#D48821] transition">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-[#D48821] transition">
              <Youtube className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}