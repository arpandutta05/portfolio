import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import {
  ArrowUpRight, ChevronLeft, ChevronRight, Code2, Github, MapPin,
  PackageCheck, RadioTower, ShoppingCart, Stethoscope, TrainFront, Trophy, Users,
} from "lucide-react"

const events = [
  {
    title: "JISTech 2k26", year: "2026", location: "JISCE, Kalyani", team: "Quantum Minds",
    project: "Smart Packaging", icon: PackageCheck, accent: "#67e8f9",
    description: "We combined IoT and AI to track packages in real time and improve shipment security.",
  },
  {
    title: "Binary", year: "2025", location: "KGEC, Kalyani", team: "Quantum Minds",
    project: "Smart Packaging System", icon: RadioTower, accent: "#c4b5fd",
    description: "We used IoT and AI to track shipments in real time and monitor package security.",
  },
  {
    title: "JISTech 2k25", year: "2025", team: "TechSparks", icon: TrainFront, accent: "#93c5fd",
    project: "Railway Track Crack & Obstacle Detection System",
    description: "We built a sensor system that detects track cracks and obstacles, alerts railway staff and shows incident photos and locations on a dashboard.",
  },
  {
    title: "Innovocon", year: "2025", location: "JISCE, Kalyani", team: "TechSparks",
    project: "DocScribd", icon: Stethoscope, accent: "#6ee7b7",
    description: "We continued developing DocScribd after Hack-O-NIT. The Innovocon version supported live appointment booking with separate access for patients and clinics.",
    link: "https://docscribd.vercel.app/", github: "https://github.com/arpandutta05/DocScribd",
  },
  {
    title: "Hack-O-NIT", year: "2024", location: "Kolkata, West Bengal", team: "TechSparks",
    project: "DocScribd", icon: Code2, accent: "#f9a8d4",
    description: "We started developing DocScribd with a focus on helping patients book doctor appointments online.",
  },
  {
    title: "JISTech 2k23", year: "2023", location: "JISCE, Kalyani", team: "TechSparks",
    project: "Smart Shopping Trolley", icon: ShoppingCart, accent: "#fcd34d",
    description: "We designed a smart trolley to make in-store shopping easier.",
    award: "1st place · CSE department", link: "https://youtu.be/V8KDdFkTdgU",
  },
]

function EventEmblem({ icon: Icon }) {
  return (
    <div aria-hidden="true" className="relative grid h-32 place-items-center overflow-hidden sm:h-44"
      style={{ backgroundImage: "radial-gradient(ellipse at center, var(--accent) -220%, transparent 70%), radial-gradient(#ffffff24 1px, transparent 1px)", backgroundSize: "100% 100%, 16px 16px" }}>
      <div className="absolute h-24 w-64 -rotate-12 rounded-[100%] border border-current opacity-40 sm:h-32 sm:w-80">
        <div className="absolute left-1/2 top-0 h-2 w-2 -translate-y-1/2 rounded-full bg-current shadow-[0_0_12px_currentColor]" />
      </div>
      <div className="absolute h-20 w-64 rotate-12 rounded-[100%] border border-current opacity-25 sm:h-24 sm:w-80" />
      <div className="grid h-20 w-20 -rotate-6 place-items-center rounded-3xl border border-current bg-slate-950 shadow-[0_0_40px_-14px_currentColor] sm:h-24 sm:w-24">
        <Icon className="h-11 w-11 sm:h-14 sm:w-14" strokeWidth={1.5} />
      </div>
    </div>
  )
}

export default function Hackathons() {
  const [index, setIndex] = useState(0)
  const reduceMotion = useReducedMotion()
  const event = events[index]
  const move = step => setIndex(i => (i + step + events.length) % events.length)
  const control = "grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white transition-colors hover:bg-white/10 focus-visible:outline-cyan-300"

  return (
    <section id="hackathons" aria-labelledby="hackathons-title" className="relative px-4 py-16 sm:py-20">
      <div className="relative z-10 mx-auto max-w-6xl">
        <header className="mb-8 text-center sm:mb-12">
          <h2 id="hackathons-title" className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl lg:text-5xl">
            Participation
          </h2>
          <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-blue-400 to-pink-400" />
        </header>

        <div className="grid items-start gap-5 md:grid-cols-[2fr_3fr] lg:gap-8">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-1 md:gap-3">
            {events.map((item, i) => (
              <button key={item.title} type="button" onClick={() => setIndex(i)}
                aria-pressed={i === index} aria-controls="event-pass"
                style={i === index ? { borderColor: item.accent, backgroundColor: item.accent + "15" } : undefined}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/80 p-3 text-left transition-colors hover:border-white/40 focus-visible:outline-white md:p-4 lg:p-5">
                <span style={{ color: item.accent }} className="hidden rounded-xl bg-white/5 p-3 md:block">
                  <item.icon size={22} aria-hidden="true" />
                </span>
                <span className="flex-1">
                  <span className="block font-mono text-xs tracking-widest" style={{ color: item.accent }}>{item.year}</span>
                  <span className="text-sm font-semibold text-white lg:text-lg">{item.title}</span>
                </span>
                {item.award && <Trophy aria-label="Award winner" className="text-amber-300" size={17} />}
                <ChevronRight aria-hidden="true" className="hidden lg:block" color={i === index ? item.accent : "#64748b"} size={18} />
              </button>
            ))}
          </div>

          <article id="event-pass" style={{ "--accent": event.accent, color: event.accent }}
            className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/15 bg-slate-950 shadow-2xl">
            <motion.div key={event.title} initial={reduceMotion ? false : { opacity: 0, y: 7 }}
              animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28 }} className="flex-1">
              <EventEmblem icon={event.icon} />
              <div className="p-5 sm:px-8 sm:py-6" aria-live="polite" aria-atomic="true">
                <div className="font-mono text-xs uppercase tracking-widest">{event.title} / {event.year}</div>
                <h3 className="mt-2 text-2xl font-bold tracking-tight text-white lg:text-3xl">{event.project || event.title}</h3>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-300">
                  {event.location && <span className="flex items-center gap-2"><MapPin size={16} aria-hidden="true" />{event.location}</span>}
                  {event.team && <span className="flex items-center gap-2"><Users size={16} aria-hidden="true" />{event.team}</span>}
                </div>
                {event.description && <p className="mt-4 leading-7 text-slate-300">{event.description}</p>}
                {event.award && <p className="mt-4 flex items-center gap-2 font-semibold"><Trophy size={18} />{event.award}</p>}
                {event.link && (
                  <div className="mt-4 flex flex-wrap gap-5 text-sm font-semibold">
                    <a href={event.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:underline">
                      {event.github ? "Open app" : "Watch demo"} <ArrowUpRight size={16} />
                    </a>
                    {event.github && <a href={event.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white hover:underline"><Github size={16} />GitHub</a>}
                  </div>
                )}
              </div>
            </motion.div>
            <footer className="relative flex items-center justify-between border-t border-dashed border-white/25 px-6 py-4 sm:px-8">
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm">0{index + 1} / 0{events.length}</span>
                <span aria-hidden="true" className="h-6 w-16 opacity-50" style={{ background: "repeating-linear-gradient(90deg,currentColor 0 2px,transparent 2px 4px,currentColor 4px 5px,transparent 5px 8px,currentColor 8px 12px,transparent 12px 14px)" }} />
              </div>
              <div className="flex gap-2">
                <button type="button" aria-label="Previous hackathon" className={control} onClick={() => move(-1)}><ChevronLeft size={20} /></button>
                <button type="button" aria-label="Next hackathon" className={control} onClick={() => move(1)}><ChevronRight size={20} /></button>
              </div>
            </footer>
          </article>
        </div>
      </div>
    </section>
  )
}
