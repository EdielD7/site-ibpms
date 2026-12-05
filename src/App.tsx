import Cta from './components/Cta'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Metodologia from './components/Metodologia'
import Modulos from './components/Modulos'
import Sobre from './components/Sobre'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Sobre />
        <Metodologia />
        <Modulos />
        <Cta />
      </main>
      <Footer />
    </>
  )
}

export default App
