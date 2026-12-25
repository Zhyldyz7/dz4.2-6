import { useEffect, useId, useRef } from 'react'
import type { HTMLAttributes, MouseEvent, ReactNode } from 'react'
import { createPortal } from 'react-dom'
import type { Size } from '../../types'
import { cx } from '../../utils/cx'

export interface ModalProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  open: boolean
  onClose: () => void
  title?: ReactNode
  footer?: ReactNode
  size?: Size
  closeOnEsc?: boolean
  closeOnOverlayClick?: boolean
  showCloseButton?: boolean
}

export function Modal({
  open,
  onClose,
  title,
  footer,
  size = 'md',
  closeOnEsc = true,
  closeOnOverlayClick = true,
  showCloseButton = true,
  className,
  children,
  ...rest
}: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const titleId = useId()

  useEffect(() => {
    if (!open) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && closeOnEsc) onClose()
    }

    const previousOverflow = document.body.style.overflow
    const previousFocus = document.activeElement as HTMLElement | null

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)
    dialogRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      previousFocus?.focus()
    }
  }, [open, closeOnEsc, onClose])

  if (!open || typeof document === 'undefined') return null

  const handleOverlayMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    if (closeOnOverlayClick && event.target === event.currentTarget) onClose()
  }

  return createPortal(
    <div className="uk-modal-overlay" onMouseDown={handleOverlayMouseDown}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        tabIndex={-1}
        className={cx('uk-modal', `uk-modal--${size}`, className)}
        {...rest}
      >
        {(title || showCloseButton) && (
          <div className="uk-modal__header">
            {title && (
              <h2 id={titleId} className="uk-modal__title">
                {title}
              </h2>
            )}
            {showCloseButton && (
              <button type="button" className="uk-modal__close" aria-label="Закрыть" onClick={onClose}>
                ×
              </button>
            )}
          </div>
        )}
        <div className="uk-modal__body">{children}</div>
        {footer && <div className="uk-modal__footer">{footer}</div>}
      </div>
    </div>,
    document.body
  )
}
