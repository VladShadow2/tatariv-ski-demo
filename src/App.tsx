import { Catalog } from './components/Catalog.tsx'
import { Footer } from './components/Footer.tsx'
import { Header } from './components/Header.tsx'
import { HeroBanner, Picker } from './components/Intro.tsx'
import { Snow } from './components/Snow.tsx'
import { StaffPanel } from './components/StaffPanel.tsx'
import { DemoProvider, useDemo } from './state/DemoContext.tsx'

function Screen() {
  const { view } = useDemo()
  return (
    <div className="page">
      {view === 'catalog' ? <Snow /> : null}
      <Header />
      {view === 'catalog' ? <HeroBanner /> : null}
      <main className={view === 'catalog' ? 'main' : 'wrap main main-staff'}>
        {view === 'catalog' ? (
          <>
            <Picker />
            <Catalog />
          </>
        ) : (
          <StaffPanel />
        )}
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <DemoProvider>
      <Screen />
    </DemoProvider>
  )
}
