import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '../../utils/cx'

export type CardPadding = 'none' | 'sm' | 'md' | 'lg'

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: ReactNode
  description?: ReactNode
  extra?: ReactNode
  footer?: ReactNode
  padding?: CardPadding
  bordered?: boolean
  hoverable?: boolean
}

export function Card({
  title,
  description,
  extra,
  footer,
  padding = 'md',
  bordered = true,
  hoverable = false,
  className,
  children,
  ...rest
}: CardProps) {
  const hasHeader = Boolean(title || description || extra)

  return (
    <div
      className={cx(
        'uk-card',
        `uk-card--pad-${padding}`,
        bordered && 'uk-card--bordered',
        hoverable && 'uk-card--hoverable',
        className
      )}
      {...rest}
    >
      {hasHeader && (
        <div className="uk-card__header">
          <div>
            {title && <h3 className="uk-card__title">{title}</h3>}
            {description && <p className="uk-card__description">{description}</p>}
          </div>
          {extra && <div className="uk-card__extra">{extra}</div>}
        </div>
      )}
      {children && <div className="uk-card__body">{children}</div>}
      {footer && <div className="uk-card__footer">{footer}</div>}
    </div>
  )
}
