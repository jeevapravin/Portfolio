import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { Icon } from './Icon'
export function Dialog({
  children,
  close,
  kind,
}: {
  children: ReactNode
  close: () => void
  kind: string
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const el = ref.current!,
      prev = document.body.style.overflow
    const opener = document.activeElement
    el.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      el.close()
      document.body.style.overflow = prev
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true })
    }
  }, [])
  function dismiss() {
    const node = ref.current
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return close()
    if (node.dataset.exiting) return
    node.dataset.exiting = 'true'
    node.animate(
      [
        { opacity: 1, transform: 'none' },
        { opacity: 0, transform: 'translateY(10px)' },
      ],
      { duration: 140, fill: 'forwards' },
    ).onfinish = () => {
      if (node.isConnected) close()
    }
  }
  return (
    <dialog
      ref={ref}
      aria-labelledby="modal-title"
      className={kind}
      onCancel={(e) => {
        e.preventDefault()
        dismiss()
      }}
      onClick={(e) => {
        if (e.target === ref.current) dismiss()
      }}
    >
      <div className="inside">
        <button aria-label="Close" className="close" onClick={dismiss}>
          <Icon name="close" />
        </button>
        {children}
      </div>
    </dialog>
  )
}
