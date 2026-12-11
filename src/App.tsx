import { About } from './components/About.tsx'
import { Footer } from './components/Footer.tsx'
import { Header } from './components/Header.tsx'
import { HeroBanner } from './components/Intro.tsx'
import { Locations } from './components/Locations.tsx'
import { Price } from './components/Price.tsx'
import { Snow } from './components/Snow.tsx'

export default function App() {
  return (
    <div className="page">
      <Snow />
      <Header />
      <HeroBanner />
      <main>
        <Price />
        <Locations />
        <About />
      </main>
      <Footer />
    </div>
  )
}
