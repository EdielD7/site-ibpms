import { useCallback, useEffect, useRef, useState } from 'react'
import IconChevronLeft from './icons/IconChevronLeft'
import IconChevronRight from './icons/IconChevronRight'
import type { Modulo } from '../data/modulos'

type Props = {
  modulos: Modulo[]
  rotulo: string
  onSelecionar?: (modulo: Modulo, gatilho: HTMLElement) => void
}

const CAPAS_POR_ROLAGEM = 4

const seta =
  'absolute top-1/2 z-10 hidden h-seta-h w-seta-w -translate-y-1/2 cursor-pointer place-items-center rounded-md bg-primary-600 text-surface-0 lg:grid'

export default function Carrossel({ modulos, rotulo, onSelecionar }: Props) {
  const trilho = useRef<HTMLDivElement>(null)
  const [podeVoltar, setPodeVoltar] = useState(false)
  const [podeAvancar, setPodeAvancar] = useState(false)

  const atualizar = useCallback(() => {
    const el = trilho.current
    if (!el) return
    setPodeVoltar(el.scrollLeft > 1)
    setPodeAvancar(el.scrollLeft + el.clientWidth < el.scrollWidth - 1)
  }, [])

  useEffect(() => {
    const el = trilho.current
    if (!el) return
    el.addEventListener('scroll', atualizar, { passive: true })
    const observador = new ResizeObserver(atualizar)
    observador.observe(el)
    return () => {
      el.removeEventListener('scroll', atualizar)
      observador.disconnect()
    }
  }, [atualizar])

  function rolar(sentido: 1 | -1) {
    const el = trilho.current
    if (!el) return
    const capas = el.children
    const passo =
      capas.length > 1
        ? (capas[1] as HTMLElement).offsetLeft - (capas[0] as HTMLElement).offsetLeft
        : el.clientWidth
    const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({
      left: sentido * passo * CAPAS_POR_ROLAGEM,
      behavior: reduzido ? 'auto' : 'smooth',
    })
  }

  return (
    <div role="region" aria-label={rotulo} className="relative">
      <div
        ref={trilho}
        className="flex w-full snap-x snap-mandatory gap-capa-gap lg:scroll-ps-[calc(var(--spacing-seta-w)+var(--spacing-seta-respiro))] overflow-x-auto [scrollbar-width:none] lg:w-carrossel [&::-webkit-scrollbar]:hidden"
      >
        {modulos.map((modulo) => (
          <button
            key={modulo.slug}
            type="button"
            onClick={(e) => onSelecionar?.(modulo, e.currentTarget)}
            className="h-capa-h w-capa-w shrink-0 cursor-pointer snap-start overflow-hidden rounded-md"
          >
            <img
              src={`/img/capas/ciclo-${modulo.ciclo}/${modulo.capa}-186.webp`}
              srcSet={`/img/capas/ciclo-${modulo.ciclo}/${modulo.capa}-186.webp 186w, /img/capas/ciclo-${modulo.ciclo}/${modulo.capa}-372.webp 372w`}
              sizes="186px"
              width={186}
              height={248}
              loading="lazy"
              decoding="async"
              alt={modulo.titulo}
              className="block size-full object-cover"
            />
          </button>
        ))}
      </div>

      {podeVoltar && (
        <button
          type="button"
          aria-label="Ver módulos anteriores"
          onClick={() => rolar(-1)}
          className={`${seta} left-0`}
        >
          <IconChevronLeft />
        </button>
      )}
      {podeAvancar && (
        <button
          type="button"
          aria-label="Ver próximos módulos"
          onClick={() => rolar(1)}
          className={`${seta} right-0`}
        >
          <IconChevronRight />
        </button>
      )}
    </div>
  )
}
