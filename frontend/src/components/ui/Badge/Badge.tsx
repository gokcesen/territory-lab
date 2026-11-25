import type { ComponentPropsWithRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../../utils/cn'

const badgeVariants = cva(
  'inline-flex w-fit items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium',
  {
    variants: {
      variant: {
        neutral: 'bg-slate-100 text-slate-600',
        accent: 'bg-accent-light text-accent-hover',
        success: 'bg-green-100 text-success',
        warning: 'bg-amber-100 text-warning',
        danger: 'bg-red-100 text-danger',
      },
    },
    defaultVariants: {
      variant: 'neutral',
    },
  },
)

export interface BadgeProps
  extends ComponentPropsWithRef<'span'>, VariantProps<typeof badgeVariants> {}

export function Badge({ variant, className, children, ...props }: BadgeProps) {
  return (
    <span {...props} className={cn(badgeVariants({ variant }), className)}>
      {children}
    </span>
  )
}
