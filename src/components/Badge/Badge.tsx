import type { HTMLAttributes } from 'react'
import type { Tone } from '../../types'
import { cx } from '../../utils/cx'

export type BadgeVariant = Tone

export type BadgeSize = 'sm' | 'md'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  size?: BadgeSize
  dot?: boolean
}

export function Badge({ variant = 'neutral', size = 'md', dot = false, className, children, ...rest }: BadgeProps) {
  return (
    <span className={cx('uk-badge', `uk-badge--${variant}`, `uk-badge--${size}`, className)} {...rest}>
      {dot && <span className="uk-badge__dot" aria-hidden="true" />}
      {children}
    </span>
  )
}
