import type { ElementType, ReactNode } from 'react'

type Props = {
  as?: ElementType
  className?: string
  children: ReactNode
}

export default function Container({ as: Tag = 'div', className = '', children }: Props) {
  return (
    <Tag className={`mx-auto w-full max-w-site px-6 lg:px-0 ${className}`}>{children}</Tag>
  )
}
