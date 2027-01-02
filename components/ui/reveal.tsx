import type { ElementType, ReactNode } from 'react'

type RevealProps = { children: ReactNode; delay?: number; as?: ElementType; className?: string; [key: string]: unknown }

/** A plain wrapper. Sections no longer fade in; the movement on the page lives in alive.module.css. */
export function Reveal({ children, delay, as, ...rest }: RevealProps) {
  void delay
  const Tag = (as ?? 'div') as ElementType
  return <Tag {...rest}>{children}</Tag>
}
