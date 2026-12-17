import CTA from './components/CTA'
import FAQ from './components/FAQ'
import Features from './components/Features'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import Logos from './components/Logos'
import Pricing from './components/Pricing'
import Stats from './components/Stats'
import Testimonials from './components/Testimonials'

export default function App() {
  return (
    <>
      <a className="skip" href="#recursos">Pular para o conteúdo</a>
      <Header />
      <main>
        <Hero />
        <Logos />
        <Features />
        <HowItWorks />
        <Stats />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
