"use client"

import { useState, useEffect } from "react"
import { Menu, X, Sun, Moon, Eclipse } from "lucide-react"

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Participation", href: "#hackathons" },
  { name: "Achievements", href: "#achievements" },
  { name: "Certificates", href: "#certificates" },
  { name: "Contact", href: "#contact" },
]

const themes = ["dark", "light", "dim"]

function ThemeButton() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem("portfolio-theme")
      if (themes.includes(saved)) return saved
    } catch {
      // Private browsing can disable storage.
    }
    return "dark"
  })
  const next = themes[(themes.indexOf(theme) + 1) % themes.length]
  const Icon = { dark: Sun, light: Eclipse, dim: Moon }[theme]
  const label = `Switch to ${next} mode (currently ${theme})`

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem("portfolio-theme", theme)
    } catch {
      // Keep the selected theme for this visit.
    }
  }, [theme])

  return (
    <button type="button" title={label} aria-label={label} onClick={() => setTheme(next)}
      className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/20 text-gray-300 transition-colors hover:bg-white/10 hover:text-white">
      <Icon size={19} aria-hidden="true" />
    </button>
  )
}

const Navigation = ({ onContact }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [active, setActive] = useState("#home")

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.querySelector(item.href)).filter(Boolean)
      const current = sections.filter(section => section.getBoundingClientRect().top <= window.innerHeight * 0.35)
        .sort((a, b) => b.getBoundingClientRect().top - a.getBoundingClientRect().top)[0]
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      setActive(atEnd ? "#contact" : "#" + (current?.id || "home"))
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("resize", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleScroll)
    }
  }, [])

  return (
    <>
      <nav className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-slate-950/95 shadow-lg backdrop-blur-xl">
        <div className="max-w-[1536px] mx-auto px-2 sm:px-4 lg:px-6">
          <div className="flex items-center justify-between gap-1 py-2 sm:gap-3">
            <a href="#home" aria-label="Arpan Dutta, home" onClick={() => setIsOpen(false)}
              className="flex shrink-0 items-center gap-1.5 rounded-full border border-purple-400/20 bg-white/10 px-4 py-2 transition-colors hover:bg-white/15 focus-visible:outline-cyan-300">
              <span aria-hidden="true" className="font-mono text-lg text-amber-400">&lt;</span>
              <span style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                className="whitespace-nowrap bg-gradient-to-r from-amber-300 via-purple-400 to-cyan-300 bg-clip-text px-1 text-xl font-bold italic leading-7 text-transparent xl:text-2xl">
                Arpan Dutta
              </span>
              <span aria-hidden="true" className="font-mono text-lg text-cyan-400">/&gt;</span>
            </a>

            {/* Desktop navigation */}
            <div className="hidden items-center rounded-full border border-purple-500/20 bg-slate-900/90 p-1 shadow-lg backdrop-blur-xl xl:flex">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  aria-current={active === item.href ? "location" : undefined}
                  className="group whitespace-nowrap rounded-full px-2 py-2 text-sm font-semibold text-gray-300 transition-colors duration-200 hover:bg-white/10 focus-visible:bg-white/10 aria-[current=location]:bg-white/10 2xl:px-4"
                >
                  <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text group-hover:text-transparent group-focus-visible:text-transparent group-aria-[current=location]:text-transparent">
                    {item.name}
                  </span>
                </a>
              ))}
            </div>

            <div className="flex items-center gap-1 sm:gap-3">
              <ThemeButton />
              <button
                className="xl:hidden rounded-full border border-purple-500/20 bg-slate-900/90 text-white hover:text-purple-400 transition-colors duration-200 p-2 pr-2 flex items-center justify-center whitespace-nowrap"
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-label="Toggle navigation"
              >
                {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile navigation (fixed + aligned inside container) */}
        {isOpen && (
          <div className="xl:hidden fixed top-16 left-4 right-4 z-50 rounded-3xl bg-slate-900/95 backdrop-blur-lg shadow-2xl border border-purple-500/20 max-h-[80vh] overflow-y-auto whitespace-nowrap">
            <div className="p-2">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  aria-current={active === item.href ? "location" : undefined}
                  className="block rounded-full px-5 py-3 text-gray-300 transition-colors hover:text-purple-400 hover:bg-purple-500/10 focus-visible:bg-purple-500/10 focus-visible:text-purple-400 aria-[current=location]:bg-purple-500/10 aria-[current=location]:text-purple-400"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
      <button
        type="button"
        onClick={() => { setIsOpen(false); onContact() }}
        className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-30 rounded-full border border-purple-400/40 bg-slate-900/95 px-5 py-3 text-sm font-semibold text-white shadow-[0_4px_24px_rgba(139,92,246,0.3)] ring-1 ring-inset ring-white/10 backdrop-blur-xl transition-colors hover:border-cyan-400 focus-visible:outline-cyan-400 sm:bottom-6 sm:right-6"
      >
        Get in Touch
      </button>
    </>
  )
}

export default Navigation

export const metadata = {
  title: "Arpan Dutta - Portfolio",
  description: "Welcome to my portfolio website. Explore my projects, skills, and experiences.",
  keywords: "Arpan Dutta, portfolio, web developer, projects, skills, achievements",
  author: "Arpan Dutta",
  viewport: "width=device-width, initial-scale=1.0",
  robots: "index, follow",
  "google-site-verification": "your-verification-code",
  "og:title": "Arpan Dutta - Portfolio",
  "og:description": "Welcome to my portfolio website. Explore my projects, skills, and experiences.",
  "og:image": "/path-to-your-image.jpg",
  "og:url": "https://yourwebsite.com",
  "twitter:card": "summary_large_image",
  "twitter:title": "Arpan Dutta - Portfolio",
  "twitter:description": "Welcome to my portfolio website. Explore my projects, skills, and experiences.",
  "twitter:image": "/path-to-your-image.jpg",
}
