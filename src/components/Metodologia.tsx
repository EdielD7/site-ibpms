import Button from './Button'
import Section from './Section'
import IconExternalLink from './icons/IconExternalLink'
import { conteudo } from '../data/conteudo'
import { links } from '../data/links'

export default function Metodologia() {
  const { titulo, destaque, descricao, itens, botao } = conteudo.metodologia
  const [antes, depois] = descricao.split(destaque)

  return (
    <Section id="metodologia" tone="surface" className="relative overflow-hidden">
      <div className="flex max-w-metodologia-texto flex-col gap-6 lg:pr-fade min-[1440px]:pr-0">
        <div className="flex flex-col gap-8">
          <h2 className="text-h2">{titulo}</h2>
          <p className="text-body-lg">
            {antes}
            <strong className="font-bold">{destaque}</strong>
            {depois}
          </p>
        </div>
        <ul className="flex flex-col gap-4 pl-2">
          {itens.map((item) => (
            <li key={item} className="flex gap-2 text-body-lg">
              <span
                aria-hidden="true"
                className="mt-2 size-2 shrink-0 rounded-full bg-accent-500 shadow-sm"
              />
              {item}
            </li>
          ))}
        </ul>
        <Button
          variant="outline"
          href={links.editora.href}
          target="_blank"
          rel="noopener noreferrer"
          icon={<IconExternalLink size={20} />}
          className="self-center"
        >
          {botao}
        </Button>
      </div>

      <div className="mt-10 lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:w-metodologia-img lg:max-w-1/2">
        <img
          src="/img/metodologia-livros-652.webp"
          srcSet="/img/metodologia-livros-652.webp 652w, /img/metodologia-livros-1304.webp 1304w"
          sizes="(min-width: 1024px) 652px, 100vw"
          width={652}
          height={540}
          loading="lazy"
          alt="Manuais de estudo da Editora Sã Palavra empilhados"
          className="w-full lg:h-full lg:object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 hidden w-fade bg-linear-to-r from-surface-100 to-transparent lg:block"
        />
      </div>
    </Section>
  )
}
