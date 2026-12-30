import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Gallery from './components/Gallery.jsx'
import Amenities from './components/Amenities.jsx'
import About from './components/About.jsx'
import Booking from './components/Booking.jsx'
import Location from './components/Location.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="site">
      <Navbar />
      <main>
        <Hero />
        <Gallery />
        <Amenities />
        <About />
        <Booking />
        <Location />
      </main>
      <Footer />
    </div>
  )
}
