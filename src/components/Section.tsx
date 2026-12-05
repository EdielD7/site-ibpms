import type { ReactNode } from 'react'
import Container from './Container'

type Tone = 'light' | 'surface' | 'dark' | 'deep'

type Props = {
  id?: string
  tone?: Tone
  className?: string
  children: ReactNode
}

const tones: Record<Tone, string> = {
  light: 'bg-surface-0 text-primary-900',
  surface: 'bg-surface-100 text-primary-900',
  dark: 'bg-primary-900 text-surface-0',
  deep: 'bg-primary-800 text-surface-0',
}

export default function Section({ id, tone = 'light', className = '', children }: Props) {
  return (
    <section
      id={id}
      data-tema={tone === 'dark' || tone === 'deep' ? 'escuro' : undefined}
      className={`py-section-y ${tones[tone]} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  )
}
