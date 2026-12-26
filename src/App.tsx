import Cta from './components/Cta'
import Equipe from './components/Equipe'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Metodologia from './components/Metodologia'
import Modulos from './components/Modulos'
import Sobre from './components/Sobre'

function App() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-md bg-accent-500 px-4 py-2 text-button text-primary-900 focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Sobre />
        <Metodologia />
        <Modulos />
        <Equipe />
        <Cta />
      </main>
      <Footer />
    </>
  )
}

export default App
