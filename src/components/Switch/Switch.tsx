import { forwardRef, useId } from 'react'
import type { ChangeEvent, InputHTMLAttributes } from 'react'
import { cx } from '../../utils/cx'

export type SwitchSize = 'sm' | 'md'

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string
  size?: SwitchSize
  onCheckedChange?: (checked: boolean) => void
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  { label, size = 'md', onCheckedChange, onChange, id, disabled, className, ...rest },
  ref
) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange?.(event)
    onCheckedChange?.(event.target.checked)
  }

  return (
    <label htmlFor={inputId} className={cx('uk-switch', `uk-switch--${size}`, disabled && 'uk-switch--disabled', className)}>
      <input
        ref={ref}
        id={inputId}
        type="checkbox"
        role="switch"
        disabled={disabled}
        onChange={handleChange}
        className="uk-switch__input"
        {...rest}
      />
      <span className="uk-switch__track" aria-hidden="true">
        <span className="uk-switch__thumb" />
      </span>
      {label && <span className="uk-switch__label">{label}</span>}
    </label>
  )
})
