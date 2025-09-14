
import Hero from '@/components/Hero'
import About from '@/components/About'
import Heritage from '@/components/Heritage'
import Mission from '@/components/Mission'
import Products from '@/components/Products'
import GlobalPresence from '@/components/GlobalPresence'
import Quality from '@/components/Quality'
import Testimonials from '@/components/Testimonials'
import News from '@/components/News'
// import DomesticBuyers from '@/components/DomesticBuyers'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>

      <Hero />
      <About />
      <Heritage />
      <Mission />
      <Products />
      <GlobalPresence />
      <Testimonials />
      <News />
      {/* <DomesticBuyers /> */}
      <Footer />
    </main>
  )
}