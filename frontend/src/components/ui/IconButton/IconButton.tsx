import type { ReactNode } from 'react'
import { Button, type ButtonProps } from '../Button/Button'

export interface IconButtonProps extends Omit<
  ButtonProps,
  'children' | 'size' | 'leadingIcon' | 'trailingIcon' | 'aria-label'
> {
  label: string
  icon: ReactNode
}

export function IconButton({ label, icon, variant = 'secondary', ...props }: IconButtonProps) {
  return (
    <Button {...props} variant={variant} size="icon" aria-label={label}>
      <span aria-hidden="true" className="inline-flex">
        {icon}
      </span>
    </Button>
  )
}
