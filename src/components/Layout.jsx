import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import useScrollReveal from '../hooks/useScrollReveal.js'

// Shared shell for every page: the navbar on top, the current page in the
// middle, and the common footer at the bottom. Also scrolls back to the top
// whenever the route changes, and animates content in as it enters the viewport.
export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  useScrollReveal()

  return (
    <div className="site">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
