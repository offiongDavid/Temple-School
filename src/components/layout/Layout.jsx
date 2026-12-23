import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import Preloader from '../shared/Preloader'
import ScrollToTop from '../shared/ScrollToTop'

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Preloader />
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
