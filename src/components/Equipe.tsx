import Section from './Section'
import { conteudo } from '../data/conteudo'

export default function Equipe() {
  return (
    <Section id="equipe" tone="surface">
      <h2 className="text-center text-h2">{conteudo.equipe.titulo}</h2>
      <ul className="mx-auto mt-8 grid max-w-equipe gap-10 sm:grid-cols-2 sm:gap-12">
        {conteudo.equipe.membros.map((membro) => (
          <li key={membro.nome} className="mx-auto w-full max-w-equipe-card">
            <figure className="h-full overflow-hidden rounded-md bg-surface-0 shadow-md">
              <img
                src={`${membro.foto}-312.webp`}
                srcSet={`${membro.foto}-312.webp 1x, ${membro.foto}-624.webp 2x`}
                width={312}
                height={416}
                alt={`Retrato de ${membro.nome}`}
                loading="lazy"
                decoding="async"
                className="h-auto w-full"
              />
              <figcaption className="flex flex-col gap-1 p-4 text-center">
                <span className="text-body-lg font-bold">{membro.nome}</span>
                <span className="text-body">{membro.cargo}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  )
}
