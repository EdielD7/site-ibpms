import Button from './Button'
import Container from './Container'
import DivisorCordilheira from './DivisorCordilheira'
import { conteudo } from '../data/conteudo'
import { links } from '../data/links'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary-900 pt-section-y pb-hero-bottom text-surface-0">
      <img
        src="/img/hero-fundo-1280.webp"
        srcSet="/img/hero-fundo-1280.webp 1280w, /img/hero-fundo-1920.webp 1920w"
        sizes="100vw"
        width={1920}
        height={756}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover object-bottom"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-primary-900/75" />

      <Container className="relative z-10">
        <div className="flex max-w-hero flex-col items-start">
          <h1 className="max-w-hero-title text-display">{conteudo.hero.titulo}</h1>
          <p className="mt-6 text-lead">{conteudo.hero.descricao}</p>
          <Button href={links.plataforma.href} className="mt-12">
            {conteudo.hero.botao}
          </Button>
        </div>
      </Container>

      <DivisorCordilheira className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full lg:h-divisor" />
    </section>
  )
}
