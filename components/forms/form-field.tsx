import type { ReactNode } from 'react'

interface FormFieldProps {
  label: string
  error?: string
  required?: boolean
  children: ReactNode
  htmlFor?: string
}

export default function FormField({ label, error, required, children, htmlFor }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-ink text-sm font-medium">
        {label}
        {required && (
          <span aria-hidden className="text-aqua-text ml-0.5">
            *
          </span>
        )}
      </label>

      {children}

      {error && (
        <p
          role="alert"
          className="text-ink mt-1 border-l-2 border-[var(--color-error)] pl-2 text-sm"
        >
          {error}
        </p>
      )}
    </div>
  )
}
