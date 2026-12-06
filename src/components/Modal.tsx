import { useEffect, useId, useRef, type RefObject } from 'react'
import Button from './Button'
import IconX from './icons/IconX'
import { conteudo } from '../data/conteudo'
import { links } from '../data/links'
import type { Modulo } from '../data/modulos'

type Props = {
  modulo: Modulo | null
  retorno?: RefObject<HTMLElement | null>
  onFechar: () => void
}

export default function Modal({ modulo, retorno, onFechar }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const idTitulo = useId()
  const { fechar, paginas, botao } = conteudo.modal

  useEffect(() => {
    const el = dialog.current
    if (!el) return
    if (modulo && !el.open) el.showModal()
    else if (!modulo && el.open) el.close()
  }, [modulo])

  const pastaCapa = modulo ? `/img/capas/ciclo-${modulo.ciclo}/${modulo.capa}` : ''

  return (
    <dialog
      ref={dialog}
      data-tema="escuro"
      aria-labelledby={idTitulo}
      onClose={() => {
        const foco = document.activeElement
        if (!foco || foco === document.body || dialog.current?.contains(foco)) {
          retorno?.current?.focus()
        }
        onFechar()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close()
      }}
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-modal overflow-y-auto rounded-md bg-primary-900 p-0 text-surface-0 shadow-md backdrop:bg-primary-900/70"
    >
      {modulo && (
        <div className="relative">
          <img
            src={`/img/modais/${modulo.capa}-650.webp`}
            width={650}
            height={650}
            alt=""
            className="absolute inset-x-0 top-0 h-modal-fundo-h w-full object-cover object-bottom"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-modal" />

          <button
            type="button"
            aria-label={fechar}
            onClick={() => dialog.current?.close()}
            className="absolute top-4 right-4 z-10 grid size-10 cursor-pointer place-items-center rounded-md bg-primary-800/80 text-surface-0"
          >
            <IconX />
          </button>

          <div className="relative flex flex-col gap-11 px-6 pt-20 pb-11 sm:px-10 sm:pt-modal-topo">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end">
              <img
                src={`${pastaCapa}-186.webp`}
                srcSet={`${pastaCapa}-186.webp 186w, ${pastaCapa}-372.webp 372w`}
                sizes="186px"
                width={186}
                height={248}
                alt=""
                className="h-capa-h w-capa-w shrink-0 rounded-md object-cover shadow-md"
              />
              <div className="flex flex-col gap-2">
                <p className="text-button text-accent-500">{conteudo.modulos.ciclos[modulo.ciclo - 1].rotulo}</p>
                <h2 id={idTitulo} className="text-display">
                  {modulo.titulo}
                </h2>
                <p className="text-small">
                  {modulo.paginas} {paginas}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4 text-body-relaxed">
              <p>{modulo.descricao}</p>
              {modulo.temas && (
                <ul className="flex flex-col gap-2">
                  {modulo.temas.map((tema) => (
                    <li key={tema} className="flex gap-2">
                      <span className="mt-2 size-2 shrink-0 rounded-full bg-accent-500 shadow-sm" />
                      {tema}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <Button href={links.plataforma.href} className="self-start">
              {botao}
            </Button>
          </div>
        </div>
      )}
    </dialog>
  )
}
