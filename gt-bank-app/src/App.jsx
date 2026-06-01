import Navbar from "../components/Navbar"
import HeroCarousel from "../components/HeroCarousel"
import AboutSection from "../components/AboutSection"
import FeatureSection from "../components/FeatureSection"
import ContactSection from "../components/ContactSection"
import Footer from "../components/Footer"

function App() {
  return (
    <div className="container bg-white my-5">

      <Navbar />

      <HeroCarousel />

      <AboutSection />

      <FeatureSection />

      <ContactSection />

      <Footer />

    </div>
  )
}

export default App