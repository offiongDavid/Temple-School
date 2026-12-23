import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, ChevronDown, ChevronRight } from 'lucide-react'

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMenus, setOpenMenus] = useState({})

  const toggleMenu = (key) => {
    setOpenMenus(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const closeAll = () => {
    setMobileOpen(false)
    setOpenMenus({})
  }

  return (
    <header className="sticky top-0 bg-[#F8F6F1] shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3" onClick={closeAll}>
          <img
            src="https://ik.imagekit.io/u9vfp7lad/tplogo.png"
            className="w-14 h-14 md:w-16 md:h-16"
            alt="Temple School Logo"
          />
          <div>
            <h1 className="text-xl md:text-2xl font-semibold text-[#0A1F44]">TEMPLE</h1>
            <p className="text-xs tracking-[0.3em] text-gray-500">SCHOOL</p>
          </div>
        </Link>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-3xl text-[#0A1F44]"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>

        {/* Navigation */}
        <nav
          className={`${
            mobileOpen ? 'flex' : 'hidden'
          } lg:flex flex-col lg:flex-row absolute lg:static top-full left-0 w-full lg:w-auto bg-white lg:bg-transparent shadow-lg lg:shadow-none p-6 lg:p-0 gap-1 lg:gap-8 text-[#0A1F44] font-medium z-40 max-h-[80vh] overflow-y-auto lg:overflow-visible`}
        >
          <Link to="/" className="hover:text-[#2E8B7D] py-3 lg:py-2" onClick={closeAll}>
            Home
          </Link>

          {/* About Us */}
          <div className="relative group">
            <button
              onClick={() => toggleMenu('about')}
              className="flex items-center justify-between w-full lg:w-auto gap-1 hover:text-[#2E8B7D] py-3 lg:py-2"
            >
              About Us
              <ChevronDown className={`w-4 h-4 transition ${openMenus.about ? 'rotate-180' : ''}`} />
            </button>

            <div
              className={`${
                openMenus.about ? 'block' : 'hidden'
              } lg:group-hover:block lg:absolute lg:top-full lg:left-0 lg:pt-2 lg:w-64 bg-white lg:rounded-xl lg:shadow-xl z-50`}
            >
              <ul className="py-2 text-sm">
                <li><Link to="/about/director" className="block px-4 py-2 hover:bg-gray-100" onClick={closeAll}>Director’s Message</Link></li>
                <li><Link to="/about/values" className="block px-4 py-2 hover:bg-gray-100" onClick={closeAll}>Our Values</Link></li>
                <li><Link to="/about/history" className="block px-4 py-2 hover:bg-gray-100" onClick={closeAll}>Our History</Link></li>
                <li><Link to="/about/ethos" className="block px-4 py-2 hover:bg-gray-100" onClick={closeAll}>Our Ethos</Link></li>
                <li><Link to="/about/facilities" className="block px-4 py-2 hover:bg-gray-100" onClick={closeAll}>Facilities</Link></li>
                <li><Link to="/about/management" className="block px-4 py-2 hover:bg-gray-100" onClick={closeAll}>Management</Link></li>
                <li><Link to="/boarding" className="block px-4 py-2 hover:bg-gray-100" onClick={closeAll}>Boarding</Link></li>

                {/* Policies */}
                <li className="relative group/sub">
                  <button
                    onClick={() => toggleMenu('policies')}
                    className="flex justify-between w-full px-4 py-2 hover:bg-gray-100"
                  >
                    Temple School Policies
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <div
                    className={`${
                      openMenus.policies ? 'block' : 'hidden'
                    } lg:group-hover/sub:block pl-4 lg:pl-0 lg:absolute lg:left-full lg:top-0 lg:ml-1 lg:w-64 bg-white lg:rounded-xl lg:shadow-xl`}
                  >
                    <Link to="/about/policies/safeguarding-statement" className="block px-4 py-2 hover:bg-gray-100" onClick={closeAll}>Safeguarding Statement</Link>
                    <Link to="/about/policies/child-protection" className="block px-4 py-2 hover:bg-gray-100" onClick={closeAll}>Child Protection Policy</Link>
                  </div>
                </li>

                {/* Gallery */}
                <li className="relative group/sub">
                  <button
                    onClick={() => toggleMenu('gallery')}
                    className="flex justify-between w-full px-4 py-2 hover:bg-gray-100"
                  >
                    Gallery
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <div
                    className={`${
                      openMenus.gallery ? 'block' : 'hidden'
                    } lg:group-hover/sub:block pl-4 lg:pl-0 lg:absolute lg:left-full lg:top-0 lg:ml-1 lg:w-56 bg-white lg:rounded-xl lg:shadow-xl`}
                  >
                    <Link to="/about/gallery/images" className="block px-4 py-2 hover:bg-gray-100" onClick={closeAll}>Image Gallery</Link>
                    <Link to="/about/gallery/videos" className="block px-4 py-2 hover:bg-gray-100" onClick={closeAll}>Video Gallery</Link>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Learning Journey */}
          <div className="relative group">
            <button
              onClick={() => toggleMenu('learning')}
              className="flex items-center justify-between w-full lg:w-auto gap-1 hover:text-[#2E8B7D] py-3 lg:py-2"
            >
              Learning Journey
              <ChevronDown className={`w-4 h-4 transition ${openMenus.learning ? 'rotate-180' : ''}`} />
            </button>
            <div
              className={`${
                openMenus.learning ? 'block' : 'hidden'
              } lg:group-hover:block lg:absolute lg:top-full lg:left-0 lg:pt-2 lg:w-64 bg-white lg:rounded-xl lg:shadow-xl z-50`}
            >
              <ul className="py-2 text-sm">
                <li><Link to="/learning/early-years" className="block px-4 py-2 hover:bg-gray-100" onClick={closeAll}>Early Years</Link></li>
                <li><Link to="/learning/primary" className="block px-4 py-2 hover:bg-gray-100" onClick={closeAll}>Primary</Link></li>
                <li><Link to="/learning/secondary" className="block px-4 py-2 hover:bg-gray-100" onClick={closeAll}>Secondary</Link></li>
                <li><Link to="/learning/college" className="block px-4 py-2 hover:bg-gray-100" onClick={closeAll}>College</Link></li>
              </ul>
            </div>
          </div>

          <Link to="/events" className="hover:text-[#2E8B7D] py-3 lg:py-2" onClick={closeAll}>Events</Link>
          <Link to="/eld" className="hover:text-[#2E8B7D] py-3 lg:py-2" onClick={closeAll}>ELD</Link>
          <Link to="/contact" className="hover:text-[#2E8B7D] py-3 lg:py-2" onClick={closeAll}>Contact Us</Link>
        </nav>
      </div>
    </header>
  )
}