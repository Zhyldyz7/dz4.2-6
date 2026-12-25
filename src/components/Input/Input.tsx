import { forwardRef, useId } from 'react'
import type { InputHTMLAttributes, ReactNode } from 'react'
import type { Size } from '../../types'
import { cx } from '../../utils/cx'

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string
  error?: string
  hint?: string
  size?: Size
  leftIcon?: ReactNode
  fullWidth?: boolean
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, hint, size = 'md', leftIcon, fullWidth = false, id, disabled, className, ...rest },
  ref
) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const messageId = `${inputId}-message`
  const message = error ?? hint

  return (
    <div className={cx('uk-field', fullWidth && 'uk-field--full', className)}>
      {label && (
        <label htmlFor={inputId} className="uk-field__label">
          {label}
        </label>
      )}
      <div
        className={cx(
          'uk-input',
          `uk-input--${size}`,
          error && 'uk-input--error',
          disabled && 'uk-input--disabled'
        )}
      >
        {leftIcon && <span className="uk-input__icon">{leftIcon}</span>}
        <input
          ref={ref}
          id={inputId}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          className="uk-input__control"
          {...rest}
        />
      </div>
      {message && (
        <p id={messageId} className={cx('uk-field__message', error && 'uk-field__message--error')}>
          {message}
        </p>
      )}
    </div>
  )
})
