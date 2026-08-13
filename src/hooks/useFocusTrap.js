import { useEffect } from 'react'

const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

function useFocusTrap(ref, active = true) {
  useEffect(() => {
    if (!active || !ref.current) return

    const el = ref.current
    const prev = document.activeElement

    // Focus first focusable element
    const first = el.querySelectorAll(FOCUSABLE)[0]
    first?.focus()

    function onKeyDown(e) {
      if (e.key !== 'Tab') return
      const focusable = [...el.querySelectorAll(FOCUSABLE)]
      if (!focusable.length) return
      const firstEl = focusable[0]
      const lastEl = focusable[focusable.length - 1]

      if (e.shiftKey) {
        if (document.activeElement === firstEl) {
          e.preventDefault()
          lastEl.focus()
        }
      } else {
        if (document.activeElement === lastEl) {
          e.preventDefault()
          firstEl.focus()
        }
      }
    }

    el.addEventListener('keydown', onKeyDown)
    return () => {
      el.removeEventListener('keydown', onKeyDown)
      prev?.focus()
    }
  }, [ref, active])
}

export default useFocusTrap
