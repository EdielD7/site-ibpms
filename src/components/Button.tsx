import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'outline'

type Common = {
  variant?: Variant
  icon?: ReactNode
  children: ReactNode
}

type AnchorProps = Common & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }
type NativeProps = Common & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }

const base =
  'inline-flex items-center justify-center gap-2.5 rounded-md px-8 h-12 text-button shadow-md cursor-pointer'

const variants: Record<Variant, string> = {
  primary: 'bg-accent-500 text-primary-900',
  outline: 'bg-surface-100 text-primary-700 border-2 border-primary-700',
}

export default function Button(props: AnchorProps | NativeProps) {
  const { variant = 'primary', icon, children, className = '', ...rest } = props
  const cls = `${base} ${variants[variant]} ${className}`

  if (props.href !== undefined) {
    const { href, ...anchor } = rest as AnchorHTMLAttributes<HTMLAnchorElement>
    return (
      <a href={href} className={cls} {...anchor}>
        {children}
        {icon}
      </a>
    )
  }

  return (
    <button type="button" className={cls} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
      {icon}
    </button>
  )
}
