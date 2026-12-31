import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Hero from './pages/Hero.jsx'
import Gallery from './pages/Gallery.jsx'
import Amenities from './pages/Amenities.jsx'
import About from './pages/About.jsx'
import Booking from './pages/Booking.jsx'
import Location from './pages/Location.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Hero />} />
          <Route path="photos" element={<Gallery />} />
          <Route path="amenities" element={<Amenities />} />
          <Route path="about" element={<About />} />
          <Route path="book" element={<Booking />} />
          <Route path="location" element={<Location />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
