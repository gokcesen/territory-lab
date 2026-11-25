import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../../utils/cn'

export type CardProps = ComponentPropsWithRef<'div'>

export function Card({ className, children, ...props }: CardProps) {
  return (
    <div
      {...props}
      className={cn(
        'rounded-panel border border-border bg-surface p-4 shadow-panel',
        className,
      )}
    >
      {children}
    </div>
  )
}
