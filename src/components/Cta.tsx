import Button from './Button'
import Section from './Section'
import IconArrowRight from './icons/IconArrowRight'
import { conteudo } from '../data/conteudo'
import { links } from '../data/links'

export default function Cta() {
  const { titulo, descricao, botao } = conteudo.cta

  return (
    <Section tone="deep">
      <div className="flex flex-col items-center gap-10 text-center">
        <div className="flex flex-col items-center gap-6">
          <h2 className="max-w-5xl text-h2">{titulo}</h2>
          <p className="max-w-cta-texto text-body-lg">{descricao}</p>
        </div>
        <Button href={links.plataforma.href} icon={<IconArrowRight size={16} />}>
          {botao}
        </Button>
      </div>
    </Section>
  )
}
