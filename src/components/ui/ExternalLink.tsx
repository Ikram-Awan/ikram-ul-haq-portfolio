import { ArrowUpRight } from 'lucide-react'
import type { AnchorHTMLAttributes, ReactNode } from 'react'

interface ExternalLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  children: ReactNode
  showIcon?: boolean
  iconClassName?: string
}

export function ExternalLink({
  href,
  children,
  showIcon = true,
  iconClassName = 'size-4',
  ...props
}: ExternalLinkProps) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      {showIcon ? <ArrowUpRight aria-hidden="true" className={iconClassName} /> : null}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
