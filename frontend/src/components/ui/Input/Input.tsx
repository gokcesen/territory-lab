import { useId, type ComponentPropsWithRef, type ReactNode } from 'react'
import { cn } from '../../../utils/cn'

export interface InputProps extends ComponentPropsWithRef<'input'> {
  label?: string
  error?: string
  helperText?: string
  leadingIcon?: ReactNode
}

export function Input({
  id,
  label,
  error,
  helperText,
  leadingIcon,
  className,
  ...props
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const descriptionId = `${inputId}-description`
  const description = error || helperText

  return (
    <div className="flex w-full flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-content">
          {label}
        </label>
      )}

      <div className="relative">
        {leadingIcon && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-muted"
          >
            {leadingIcon}
          </span>
        )}

        <input
          {...props}
          id={inputId}
          aria-invalid={error ? true : props['aria-invalid']}
          aria-describedby={
            [props['aria-describedby'], description ? descriptionId : undefined]
              .filter(Boolean)
              .join(' ') || undefined
          }
          className={cn(
            'h-10 w-full rounded-control border border-border bg-surface px-3',
            'text-sm text-content placeholder:text-muted',
            'transition-colors',
            'disabled:cursor-not-allowed disabled:opacity-50',
            leadingIcon && 'pl-10',
            error && 'border-danger',
            className,
          )}
        />
      </div>

      {description && (
        <p id={descriptionId} className={cn('text-xs', error ? 'text-danger' : 'text-muted')}>
          {description}
        </p>
      )}
    </div>
  )
}
