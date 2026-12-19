import { useEffect, useRef } from "react"

function placeBadge(element, x, y) {
  const { clientWidth, clientHeight } = document.documentElement
  element.style.left = Math.max(8, Math.min(x, clientWidth - element.offsetWidth - 8)) + "px"
  element.style.top = Math.max(8, Math.min(y, clientHeight - element.offsetHeight - 8)) + "px"
  element.style.bottom = "auto"
}

function Artwork() {
  return (
    <span aria-hidden="true" className="grid h-full w-full place-items-center rounded-full bg-[radial-gradient(circle_at_30%_15%,#393054,#101428_70%)] ring-1 ring-inset ring-white/20">
      <svg viewBox="0 0 48 48" className="h-11 w-11 sm:h-12 sm:w-12" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 35 17 12l10 23M10 27h13" stroke="#fde6bd" strokeWidth="2.8" />
        <path d="M24 13h6a11 11 0 0 1 0 22h-6M27 13v22" stroke="#a5f3fc" strokeWidth="2.8" />
        <path d="m36 4 1.2 3.8L41 9l-3.8 1.2L36 14l-1.2-3.8L31 9l3.8-1.2Z" fill="#f5d0fe" />
      </svg>
    </span>
  )
}

export default function Monogram() {
  const badge = useRef(null)
  const grip = useRef(null)
  const trail = useRef(null)
  const flight = useRef(null)
  const cooldown = useRef(0)

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")

    function repel(event) {
      if (event.pointerType !== "mouse" || event.buttons || grip.current ||
          reduced.matches || performance.now() < cooldown.current) return
      const element = badge.current
      const { left, top, width } = element.getBoundingClientRect()
      const dx = left + width / 2 - event.clientX
      const dy = top + width / 2 - event.clientY
      const distance = Math.hypot(dx, dy)
      if (distance > width / 2 + 24) return

      // Deflect away from screen edges so the badge can escape a corner.
      const { clientWidth, clientHeight } = document.documentElement
      const stride = Math.min(165, clientWidth / 3)
      let x = dx / (distance || 1) * stride
      let y = dy / (distance || 1) * stride
      if (left + x < 8 || left + x + width > clientWidth - 8) x = -x
      if (top + y < 8 || top + y + width > clientHeight - 8) y = -y
      if (!distance) {
        x = left < clientWidth / 2 ? stride : -stride
        y = top < clientHeight / 2 ? stride / 2 : -stride / 2
      }

      // Leave time to grab the badge before it can react again.
      cooldown.current = performance.now() + 1300
      placeBadge(element, left + x, top + y)
      const end = element.getBoundingClientRect()
      const offset = (fraction, scale) =>
        `translate(${(left - end.left) * fraction}px, ${(top - end.top) * fraction}px) scale(${scale})`
      flight.current = element.animate([
        { transform: offset(1, 1) },
        { transform: offset(0, 1) },
      ], { duration: 380, easing: "cubic-bezier(.18,.8,.28,1)" })

      Array.from(trail.current.children).forEach((copy, i) => {
        copy.style.left = end.left + "px"
        copy.style.top = end.top + "px"
        const fraction = 1 - i * 0.28
        const scale = 0.42 + i * 0.12
        copy.animate([
          { transform: offset(fraction, scale), opacity: 0.95 },
          { transform: offset(fraction - 0.08, scale), opacity: 0.8, offset: 0.45 },
          { transform: offset(fraction - 0.16, 0.18), opacity: 0 },
        ], { duration: 720, delay: 60 + i * 75, easing: "ease-out" })
      })
    }

    function keepVisible() {
      const element = badge.current
      if (!element.style.top) return
      const { left, top } = element.getBoundingClientRect()
      placeBadge(element, left, top)
    }
    window.addEventListener("pointermove", repel)
    window.addEventListener("resize", keepVisible)
    return () => {
      window.removeEventListener("pointermove", repel)
      window.removeEventListener("resize", keepVisible)
    }
  }, [])

  function startDrag(event) {
    if (!event.isPrimary || event.button !== 0) return
    const { left, top } = event.currentTarget.getBoundingClientRect()
    flight.current?.cancel()
    placeBadge(event.currentTarget, left, top)
    grip.current = { x: event.clientX - left, y: event.clientY - top }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function drag(event) {
    if (!grip.current || !event.currentTarget.hasPointerCapture(event.pointerId)) return
    placeBadge(event.currentTarget, event.clientX - grip.current.x, event.clientY - grip.current.y)
  }

  function moveWithKeys(event) {
    const directions = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }
    const direction = directions[event.key]
    if (!direction) return
    event.preventDefault()
    const { left, top } = event.currentTarget.getBoundingClientRect()
    placeBadge(event.currentTarget, left + direction[0] * 12, top + direction[1] * 12)
  }

  return (
    <>
      <div ref={trail} aria-hidden="true" className="pointer-events-none">
        {[0, 1, 2].map(i => (
          <div key={i} className="fixed left-0 top-0 z-20 h-14 w-14 rounded-full bg-[conic-gradient(from_210deg,#67e8f9,#a78bfa,#f9a8d4,#fcd34d,#67e8f9)] p-[2px] opacity-0 sm:h-16 sm:w-16">
            <Artwork />
          </div>
        ))}
      </div>
      <div ref={badge} tabIndex={0} role="group" aria-label="AD monogram. Drag or use arrow keys to move."
        title="Drag or use arrow keys to move"
        onPointerDown={startDrag} onPointerMove={drag} onLostPointerCapture={() => { grip.current = null; cooldown.current = performance.now() + 1000 }}
        onKeyDown={moveWithKeys}
        className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-4 z-30 h-14 w-14 cursor-grab touch-none select-none rounded-full bg-[conic-gradient(from_210deg,#67e8f9,#a78bfa,#f9a8d4,#fcd34d,#67e8f9)] p-[2px] shadow-[0_0_20px_#a78bfa55] transition-shadow hover:shadow-[0_0_28px_#67e8f988] focus-visible:outline-cyan-400 active:cursor-grabbing sm:bottom-6 sm:left-6 sm:h-16 sm:w-16">
        <Artwork />
      </div>
    </>
  )
}
