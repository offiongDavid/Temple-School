import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function Preloader() {
  const [loading, setLoading] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => setLoading(false), 1800)
    return () => clearTimeout(timer)
  }, [location.pathname])

  if (!loading) return null

  return (
    <div className="fixed inset-0 bg-[#0A1F44] z-[9999] flex items-center justify-center">
      <img
        src="https://ik.imagekit.io/u9vfp7lad/tplogo.png"
        alt="Temple School"
        className="w-20 h-30 md:w-40 md:h-40 animate-bounce"
      />
    </div>
  )
}