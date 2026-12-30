import Section from './Section'
import { conteudo } from '../data/conteudo'

export default function Sobre() {
  return (
    <Section id="sobre" tone="gradient" className="pt-10">
      <div className="flex flex-col gap-12 lg:flex-row lg:items-center">
        <img
          src="/img/logo-ibpms.svg"
          width={424}
          height={386}
          loading="lazy"
          alt="Logo do Instituto Bíblico Pentecostal Monte Sinai"
          className="h-auto w-full max-w-sobre-logo-mobile self-center lg:w-sobre-logo lg:max-w-none lg:shrink-0"
        />
        <div className="flex flex-col gap-8">
          <h2 className="text-h2">{conteudo.sobre.titulo}</h2>
          <div className="flex flex-col gap-4 text-body-lg">
            {conteudo.sobre.paragrafos.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
