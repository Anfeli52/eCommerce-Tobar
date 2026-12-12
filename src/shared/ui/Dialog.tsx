import { useEffect, useRef, type ReactNode } from 'react'

interface Props {
  className: string
  label: string
  onClose: () => void
  children: ReactNode
}

/** <dialog> nativo: gestiona el foco, la tecla Escape y el fondo. Se abre al montarse. */
export function Dialog({ className, label, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
    return () => dialog?.close()
  }, [])

  return (
    <dialog
      ref={ref}
      className={className}
      aria-label={label}
      onCancel={(e) => { e.preventDefault(); onClose() }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      {children}
    </dialog>
  )
}
