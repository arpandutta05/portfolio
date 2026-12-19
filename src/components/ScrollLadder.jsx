import { useEffect, useRef, useState } from "react"
import { ArrowDownToLine, ArrowUpToLine } from "lucide-react"

import "./ScrollLadder.css"

function BambooRails() {
  return (
    <svg aria-hidden="true" width="40" height="100%" className="pointer-events-none absolute inset-0">
      <defs>
        <linearGradient id="bamboo">
          <stop stopColor="#67412a" />
          <stop offset=".28" stopColor="#d69d5b" />
          <stop offset=".5" stopColor="#ffe3a8" />
          <stop offset=".82" stopColor="#bf8145" />
          <stop offset="1" stopColor="#684327" />
        </linearGradient>
        <linearGradient id="rung" href="#bamboo" x2="0" y2="1" />
        <pattern id="bamboo-steps" width="40" height="72" patternUnits="userSpaceOnUse">
          {[16, 52].map(y => (
            <g key={y} transform={`translate(0 ${y}) rotate(${y === 16 ? 2 : -2} 20 0)`}>
              <rect x="1" y="-3" width="38" height="6" rx="2" fill="url(#rung)" />
              {[7, 33].map(x => (
                <g key={x} transform={`translate(${x} 0)`}>
                  <rect x="-4" y="-4" width="8" height="8" rx="2" fill="#85512d" />
                  <path d="M-3 -3L3 3M-3 3L3 -3" stroke="#efbf80" strokeWidth="1.5" />
                  <path d="M-3 13Q0 15 3 13" stroke="#80512e" fill="none" />
                </g>
              ))}
            </g>
          ))}
        </pattern>
      </defs>
      <rect x="4" width="6" height="100%" rx="3" fill="url(#bamboo)" />
      <rect x="30" width="6" height="100%" rx="3" fill="url(#bamboo)" />
      <rect width="40" height="100%" fill="url(#bamboo-steps)" />
    </svg>
  )
}

function scrollLimit() {
  return Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
}

export default function ScrollLadder() {
  const [position, setPosition] = useState(0)
  const jumpingDown = useRef(false)

  useEffect(() => {
    function syncPosition() {
      const limit = scrollLimit()
      setPosition(limit ? Math.round(window.scrollY / limit * 1000) : 0)
    }
    function finishJump() {
      if (!jumpingDown.current) return
      jumpingDown.current = false
      // Section reveals can change the page height during a long smooth scroll.
      const bottom = scrollLimit()
      if (bottom - window.scrollY < 150) window.scrollTo({ top: bottom, behavior: "instant" })
    }
    const observer = new ResizeObserver(syncPosition)
    observer.observe(document.body)
    window.addEventListener("scroll", syncPosition, { passive: true })
    window.addEventListener("resize", syncPosition)
    document.addEventListener("scrollend", finishJump)
    syncPosition()
    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", syncPosition)
      window.removeEventListener("resize", syncPosition)
      document.removeEventListener("scrollend", finishJump)
    }
  }, [])

  function jump(top) {
    jumpingDown.current = top > window.scrollY
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollTo({ top, behavior: reduced ? "instant" : "smooth" })
  }

  const button = "grid h-10 w-10 shrink-0 place-items-center rounded-full border border-amber-400/40 bg-slate-900/95 text-amber-200 transition-colors hover:border-amber-300 focus-visible:outline-cyan-400"

  return (
    <div role="group" aria-label="Page scrolling" onPointerDown={() => { jumpingDown.current = false }}
      className="scroll-ladder fixed bottom-20 right-2 top-20 z-30 hidden w-10 flex-col items-center gap-1 drop-shadow-md 2xl:right-5">
      <button type="button" title="Scroll to top" aria-label="Scroll to top" className={button} onClick={() => jump(0)}>
        <ArrowUpToLine size={17} />
      </button>
      <div className="relative min-h-0 w-full flex-1">
        <BambooRails />
        <input type="range" aria-label="Page position" aria-valuetext={Math.round(position / 10) + "%"}
          min="0" max="1000" value={position}
          onChange={event => window.scrollTo({ top: event.target.valueAsNumber / 1000 * scrollLimit(), behavior: "instant" })}
          className="absolute inset-0 m-0 h-full w-full cursor-ns-resize appearance-none rounded-lg bg-transparent [writing-mode:vertical-lr] focus-visible:outline-cyan-400" />
      </div>
      <button type="button" title="Scroll to bottom" aria-label="Scroll to bottom" className={button} onClick={() => jump(scrollLimit())}>
        <ArrowDownToLine size={17} />
      </button>
    </div>
  )
}
