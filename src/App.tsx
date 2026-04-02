import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import VideoSection from './components/VideoSection'
import Features from './components/Features'
import Footer from './components/Footer'
import BookingModal from './components/BookingModal'

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [selectedService, setSelectedService] = useState('')

  const openBooking = (service?: string) => {
    setSelectedService(service || '')
    setIsBookingOpen(true)
  }

  return (
    <div className="min-h-screen bg-black">
      <Navbar onBookStudio={() => openBooking()} />
      <Hero />
      <Services onBookService={openBooking} />
      <VideoSection />
      <Features />
      <Footer />
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preselectedService={selectedService}
      />
    </div>
  )
}

export default App
