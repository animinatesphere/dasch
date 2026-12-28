import { useLayoutEffect, useRef } from 'react'
import * as m from 'motion/react-m'

const WaitlistModal = ({ email, onClose }) => {
  const dialogRef = useRef(null)

  // showModal() gives us focus trapping and Esc-to-close; close() hands focus back
  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog.open) dialog.showModal()
    return () => dialog.close()
  }, [])

  // Let the closing animation play instead of vanishing straight away
  const handleCancel = (e) => {
    e.preventDefault()
    onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      onCancel={handleCancel}
      onClose={onClose}
      aria-labelledby="waitlist-title"
      className="inter fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-transparent text-black backdrop:bg-transparent"
    >
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.target === e.currentTarget && onClose()}
        className="flex min-h-full items-center justify-center bg-black/60 p-5"
      >
        <m.div
          initial={{ scale: 0.8, y: 60 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 30 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className="w-full max-w-[366px] rounded-[24px] bg-white p-6 shadow-2xl"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5C5C5C]">
            Dasch waitlist
          </p>
          <h2 id="waitlist-title" className="mt-2 text-2xl font-bold tracking-tight">
            You’re on the list
          </h2>
          <p className="mt-2 text-[15px] leading-[22px] text-[#5C5C5C]">
            This is a prototype confirmation. No email address was submitted.
          </p>

          <div className="mt-5 rounded-xl bg-[#EFEFEF] px-3.5 py-3">
            <p className="text-xs font-medium text-[#5C5C5C]">
              {email ? 'Your email' : 'Example email'}
            </p>
            <p className="mt-1 break-all text-[15px] font-semibold">
              {email || 'student@example.com'}
            </p>
          </div>

          <m.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={onClose}
            className="mt-5 h-12 w-full cursor-pointer rounded-full bg-black text-sm font-semibold text-white transition-colors hover:bg-[#171717]"
          >
            Done
          </m.button>
        </m.div>
      </m.div>
    </dialog>
  )
}

export default WaitlistModal
