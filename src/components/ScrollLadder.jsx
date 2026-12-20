import { useEffect, useState } from "react"

import { navItems } from "./navItems"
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
      </defs>
      <rect x="4" width="6" height="100%" rx="3" fill="url(#bamboo)" />
      <rect x="30" width="6" height="100%" rx="3" fill="url(#bamboo)" />
      {navItems.map(({ href }, index) => (
        <svg key={href} y={index / (navItems.length - 1) * 100 + "%"} height="1" overflow="visible">
            <g transform={`translate(0 ${7 - 14 * index / (navItems.length - 1)}) rotate(${index % 2 ? -2 : 2} 20 0)`}>
            <rect x="1" y="-3" width="38" height="6" rx="2" fill="url(#rung)" />
            {[7, 33].map(x => (
                <g key={x} transform={`translate(${x} 0)`}>
                <rect x="-4" y="-4" width="8" height="8" rx="2" fill="#85512d" />
              <path d="M-3 -3L3 3M-3 3L3 -3" stroke="#efbf80" strokeWidth="1.5" />
              </g>
          ))}
          </g>
        </svg>
      ))}
    </svg>
  )
}

function scrollLimit() {
  return Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
}

export default function ScrollLadder() {
  const [position, setPosition] = useState(0)
  const [hovered, setHovered] = useState(null)

  useEffect(() => {
    const sections = navItems.map(item => document.querySelector(item.href))
    function syncPosition() {
      const limit = scrollLimit()
      const active = sections.findLastIndex(section => section && section.getBoundingClientRect().top <= window.innerHeight * 0.25)
      setPosition(limit && window.scrollY >= limit - 1 ? sections.length - 1 : Math.max(0, active))
    }
    const observer = new ResizeObserver(syncPosition)
    observer.observe(document.body)
    window.addEventListener("scroll", syncPosition, { passive: true })
    window.addEventListener("resize", syncPosition)
    syncPosition()
    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", syncPosition)
      window.removeEventListener("resize", syncPosition)
    }
  }, [])

  function showStep(event) {
    const { top, height } = event.currentTarget.getBoundingClientRect()
    // The 14px slider thumb stops 7px from either end.
    const spacing = (height - 14) / (navItems.length - 1)
    const offset = event.clientY - top - 7
    const index = Math.round(offset / spacing)
    setHovered(navItems[index] && Math.abs(offset - index * spacing) <= 12 ? index : null)
  }

  return (
    <div className="scroll-ladder fixed bottom-20 right-2 top-20 z-30 hidden w-10 drop-shadow-md 2xl:right-5">
      <BambooRails />
      <input type="range" aria-label="Page position" aria-valuetext={navItems[position].name}
        onPointerEnter={showStep} onPointerMove={showStep} onPointerLeave={() => setHovered(null)}
        min="0" max={navItems.length - 1} value={position}
        onChange={event => document.querySelector(navItems[event.target.valueAsNumber].href)?.scrollIntoView({ behavior: "instant" })}
        className="absolute inset-0 m-0 h-full w-full cursor-ns-resize appearance-none rounded-lg bg-transparent [writing-mode:vertical-lr] focus-visible:outline-cyan-400" />
      {hovered !== null && (
        <span aria-hidden="true"
          className="pointer-events-none absolute right-full mr-3 -translate-y-1/2 whitespace-nowrap rounded-md border border-amber-400/40 bg-slate-900 px-3 py-1 text-sm text-amber-100 shadow-lg"
          style={{ top: `calc(7px + (100% - 14px) * ${hovered / (navItems.length - 1)})` }}>
          {navItems[hovered].name}
        </span>
      )}
    </div>
  )
}
