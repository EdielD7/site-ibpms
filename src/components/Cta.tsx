import Button from './Button'
import Section from './Section'
import IconArrowRight from './icons/IconArrowRight'
import { conteudo } from '../data/conteudo'
import { links } from '../data/links'

export default function Cta() {
  const { titulo, descricao } = conteudo.cta

  return (
    <Section tone="deep">
      <div className="flex flex-col items-center gap-10 text-center">
        <div className="flex flex-col items-center gap-6">
          <h2 className="max-w-5xl text-h2">{titulo}</h2>
          <p className="max-w-3xl text-body-lg">{descricao}</p>
        </div>
        <div className="flex items-center gap-2.5">
          <Button href={links.plataforma.href}>{conteudo.hero.botao}</Button>
          <IconArrowRight size={16} className="text-surface-0" />
        </div>
      </div>
    </Section>
  )
}
