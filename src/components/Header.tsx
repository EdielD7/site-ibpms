import { useEffect, useRef, useState } from 'react'
import Button from './Button'
import Container from './Container'
import IconMenu2 from './icons/IconMenu2'
import IconX from './icons/IconX'
import { conteudo, menu } from '../data/conteudo'
import { links } from '../data/links'

export default function Header() {
  const [aberto, setAberto] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!aberto) return
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAberto(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', aoTeclar)
    return () => document.removeEventListener('keydown', aoTeclar)
  }, [aberto])

  const fechar = () => setAberto(false)

  return (
    <header className="sticky top-0 z-50 bg-primary-900">
      <Container className="flex items-center justify-between py-4">
        <a href="#" className="text-logo text-accent-500">
          {conteudo.header.logo}
        </a>

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={aberto}
          aria-controls="menu-principal"
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setAberto((v) => !v)}
          className="flex size-12 cursor-pointer items-center justify-center text-surface-0 lg:hidden"
        >
          {aberto ? <IconX /> : <IconMenu2 />}
        </button>

        <div
          id="menu-principal"
          className={`${aberto ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-6 bg-primary-900 px-6 pb-6 lg:static lg:flex lg:flex-row lg:items-center lg:bg-transparent lg:p-0`}
        >
          <nav aria-label="Principal">
            <ul className="flex flex-col gap-4 lg:flex-row lg:gap-6">
              {menu.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={fechar} className="text-body text-surface-0">
                    {item.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <Button href={links.plataforma.href} onClick={fechar} className="lg:w-auto">
            {conteudo.header.botao}
          </Button>
        </div>
      </Container>
    </header>
  )
}
