import Section from './Section'
import { conteudo } from '../data/conteudo'

export default function Sobre() {
  return (
    <Section id="sobre" tone="gradient" className="pt-10">
      <div className="flex flex-col gap-12 lg:flex-row lg:items-start">
        <img
          src="/img/sobre-456.webp"
          srcSet="/img/sobre-456.webp 456w, /img/sobre-912.webp 912w"
          sizes="(min-width: 1024px) 456px, 100vw"
          width={456}
          height={402}
          loading="lazy"
          alt="Alunos estudando a Bíblia em grupo"
          className="w-full rounded-md shadow-md lg:w-sobre-img lg:shrink-0"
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
