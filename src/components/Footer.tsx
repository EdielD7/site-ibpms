import Container from './Container'
import IconBrandInstagram from './icons/IconBrandInstagram'
import { conteudo, menu } from '../data/conteudo'
import { links } from '../data/links'

const ano = new Date().getFullYear()

export default function Footer() {
  const { logo, descricao, navegacao, contato } = conteudo.footer
  const [rua, cidade] = contato.endereco.split(' - ')

  return (
    <footer data-tema="escuro" className="bg-primary-900 py-10 text-surface-0">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
          <div className="flex flex-col gap-5 lg:w-66">
            <p className="text-logo text-accent-500">{logo}</p>
            <p className="text-small">{descricao}</p>
          </div>

          <nav aria-label="Rodapé" className="flex flex-col gap-6">
            <h2 className="text-small-strong">{navegacao.titulo}</h2>
            <ul className="flex flex-col gap-3">
              {menu.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-small">
                    {item.rotulo}
                  </a>
                </li>
              ))}
              <li>
                <a href={links.plataforma.href} className="text-small-strong text-accent-500">
                  {navegacao.entrar}
                </a>
              </li>
            </ul>
          </nav>

          <div className="flex flex-col gap-6 lg:w-77">
            <h2 className="text-small-strong">{contato.titulo}</h2>
            <ul className="flex flex-col gap-4 text-small">
              <li>
                {rua} -<br />
                {cidade}
              </li>
              <li>
                <a href={links.telefone.href}>{contato.telefone}</a>
              </li>
              <li>
                <a href={links.email.href}>{contato.email}</a>
              </li>
              <li>{contato.horario}</li>
            </ul>
          </div>
        </div>

        <hr className="border-surface-0" />

        <div className="flex items-center justify-between gap-4">
          <p className="text-small">© {ano} {conteudo.footer.copyright}</p>
          <a
            href={links.instagram.href}
            target="_blank"
            rel={links.instagram.rel}
            aria-label="Instagram (abre em nova aba)"
            className="grid size-8.5 shrink-0 place-items-center rounded-full bg-primary-600"
          >
            <IconBrandInstagram size={18} />
          </a>
        </div>
      </Container>
    </footer>
  )
}
