import { Activity, ArrowLeft, ArrowRight, ArrowUpRight, Github, Headphones, PaintRoller, ShoppingCart, Sprout, Stethoscope, TrainFront } from "lucide-react"
import { useLayoutEffect, useRef, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import DocumentViewer from "./DocumentViewer"

const projects = [
  {
    title: "CKD Prediction using ML",
    description:
      "Users can upload a CSV or choose a sample dataset to estimate chronic kidney disease risk and download predictions.",
    tech: [
      "Flask",
      "XGBoost",
      "scikit-learn",
      "React",
      "Vite",
      "Tailwind CSS",
    ],
    image:
      "https://github.com/arpandutta05/CKD_Prediction/blob/main/frontend/src/assets/ckd_illustration.png?raw=true",
    liveDemo: "https://ckdprediction.vercel.app/",
    github: "https://github.com/arpandutta05/CKD_Prediction",
    shortTitle: "CKD Prediction", label: "Machine learning", icon: Activity, accent: "#67e8f9",
  },
  {
    title: "DocScribd - Doctor Appointment Booking",
    description:
      "Patients can book doctor appointments in real time. Clinics and patients have separate accounts with role-based access.",
    tech: ["MongoDB", "Express.js", "React", "Node.js", "JWT"],
    image:
      "https://docscribd.vercel.app/static/media/brand_logo.f58c356d3724b91d5018.png",
    liveDemo: "https://docscribd.vercel.app/",
    github: "https://github.com/arpandutta05/DocScribd",
    shortTitle: "DocScribd", label: "Healthcare", icon: Stethoscope, accent: "#c4b5fd",
  },
  {
    title: "PlantTribe - Smart Gardening Platform",
    description:
      "PlantTribe helps growers identify plant diseases from photos, track compost and get voice guidance.",
    tech: ["MERN Stack", "Razorpay", "ML", "Voice Recognition"],
    image:
      "/img/PlantTribe.png",
    liveDemo: "https://planttribe.onrender.com/",
    github: "https://github.com/arpandutta05/PlantTribe",
    shortTitle: "PlantTribe", label: "Gardening", icon: Sprout, accent: "#86efac", screenshot: true,
  },
  {
    title: "Ambient Sound Assistant",
    description:
      "Listen to your surroundings through headphones with separate controls for microphone gain and playback volume. Audio stays on your device.",
    tech: ["Web Audio API", "MediaDevices API", "Vite"],
    image: "/img/AmbientSoundAssistant.png",
    liveDemo: "https://ambientsoundassistant.vercel.app/",
    github: "https://github.com/arpandutta05/AmbientSoundAssistant",
    shortTitle: "Ambient Sound", label: "Audio processing", icon: Headphones, accent: "#fcd34d", screenshot: true,
  },
  {
    title: "Dutta Colour World",
    description:
      "Customers can compare paint colours and preview combinations on photos of their own rooms.",
    tech: ["JavaScript", "CSS", "Vercel"],
    image: "https://duttacolourworld.vercel.app/room.png",
    liveDemo: "https://duttacolourworld.vercel.app/",
    github: "https://github.com/arpandutta05/ColorWorld",
    shortTitle: "Dutta Colour World", label: "Paint visualizer", icon: PaintRoller, accent: "#fda4af", screenshot: true,
  },
  {
    title: "Railway Track Crack & Obstacle Detection System",
    shortTitle: "Railway Safety", label: "IoT", icon: TrainFront, accent: "#93c5fd",
    description:
      "Sensors detect track cracks and obstacles and trigger Wi-Fi alerts. Railway staff can review fault severity, photos and locations on a dashboard to plan maintenance.",
    features: [
      "Automatic crack and obstacle detection",
      "Real-time fault monitoring and alerts",
      "ESP32-CAM image capture",
      "Fault severity classification",
      "Automatic buzzer warnings",
      "Location-based incident reports",
      "Web monitoring dashboard",
    ],
    tech: ["IoT", "NodeMCU ESP8266", "ESP32-CAM", "Embedded C/C++", "Arduino IDE", "Ultrasonic Sensors", "IR Sensor", "UART", "Wi-Fi", "REST API"],
  },
  {
    title: "Smart Shopping Trolley",
    shortTitle: "Smart Trolley", label: "Smart retail", icon: ShoppingCart, accent: "#fcd34d",
    description:
      "Our team, TechSparks, built an IoT trolley to make in-store shopping easier. It won first place in the CSE department at JISTech 2k23.",
    tech: ["IoT"],
    image: "https://i.ytimg.com/vi/V8KDdFkTdgU/hqdefault.jpg",
    screenshot: true,
    liveDemo: "https://youtu.be/V8KDdFkTdgU",
    demoLabel: "Watch video",
  },
];

// Repeat odd-length lists twice so the branches keep alternating at the seam.
const cycle = projects.length % 2 ? [...projects, ...projects] : projects
const branches = Array(5).fill(cycle).flat()
const origin = cycle.length * 2

function ProjectBranches({ index, onSelect }) {
  const rail = useRef(null)
  const drag = useRef(null)
  const reduceMotion = useReducedMotion()

  useLayoutEffect(() => {
    const viewport = rail.current
    const first = viewport.firstElementChild.children[origin]
    viewport.scrollLeft = first.offsetLeft + (first.offsetWidth - viewport.clientWidth) / 2
  }, [])

  function wrapScroll(event) {
    const viewport = event.currentTarget
    const width = viewport.scrollWidth / 5
    const center = viewport.scrollLeft + viewport.clientWidth / 2
    if (center >= width * 1.5 && center <= width * 3.5) return
    const shift = (2 - Math.floor(center / width)) * width
    viewport.scrollLeft += shift
    if (drag.current) drag.current.left += shift
  }

  function select(position) {
    const viewport = rail.current
    const branch = viewport.firstElementChild.children[position]
    viewport.scrollTo({
      left: branch.offsetLeft + (branch.offsetWidth - viewport.clientWidth) / 2,
      behavior: reduceMotion ? "instant" : "smooth",
    })
    onSelect(position % projects.length)
  }

  function move(step) {
    const viewport = rail.current
    const width = viewport.firstElementChild.firstElementChild.offsetWidth
    const center = (viewport.scrollLeft + viewport.clientWidth / 2) / width - 0.5
    const nearest = index + Math.round((center - index) / projects.length) * projects.length
    select(nearest + step)
  }

  function startDrag(event) {
    drag.current = null
    if (event.pointerType !== "mouse" || event.button !== 0) return
    drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft, moved: false }
  }

  function moveDrag(event) {
    const start = drag.current
    if (!start || event.buttons !== 1) return
    const distance = event.clientX - start.x
    if (!start.moved && Math.abs(distance) < 5) return
    start.moved = true
    event.currentTarget.setPointerCapture(event.pointerId)
    event.currentTarget.scrollLeft = start.left - distance
  }

  return (
    <div className="mt-3">
      <div className="relative [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div ref={rail} onScroll={wrapScroll} role="group" aria-label="Choose a project"
          onPointerDown={startDrag} onPointerMove={moveDrag}
          onPointerUp={() => { drag.current = null }}
          onPointerCancel={() => { drag.current = null }}
          className="relative cursor-grab select-none overflow-x-auto overscroll-x-contain active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex w-max">
            {branches.map((item, position) => {
              const i = position % projects.length
              const copy = position < origin || position >= origin + projects.length
              const active = index === i
              return (
                <div key={position} className="relative h-[204px] w-[240px] shrink-0" style={{ color: item.accent }}>
                  <svg aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 240 240" className="pointer-events-none absolute inset-0 h-full w-full"
                    fill="none" strokeLinecap="round">
                    <g transform={position % 2 ? "translate(0 240) scale(1 -1)" : undefined}>
                      <path d="M0 120 C55 120 65 132 120 132 S185 120 240 120" stroke="#475569" strokeWidth="6" />
                      <path d="M0 120 C55 120 65 132 120 132 S185 120 240 120" stroke="#cbd5e1" strokeDasharray="2 5" strokeWidth="3" />
                      <g opacity={active ? 1 : 0.55}>
                        <path d="M88 131 Q118 122 120 80 M112 108 Q124 99 138 99" stroke="currentColor" strokeWidth="3" />
                        <path d="M129 100 Q134 84 153 91 Q146 106 129 100 M115 106 Q96 105 95 90 Q111 89 115 106" fill="currentColor" />
                        <circle cx="88" cy="131" r="7" fill="#0f172a" stroke="currentColor" strokeWidth="3" />
                        {active && <circle cx="88" cy="131" r="3" fill="currentColor" />}
                      </g>
                    </g>
                  </svg>
                  <button type="button" aria-pressed={active} aria-controls="project-details"
                    tabIndex={copy ? -1 : 0} aria-hidden={copy || undefined}
                    onClick={() => select(position)}
                    style={active ? { borderColor: item.accent, boxShadow: "0 0 28px " + item.accent + "28" } : undefined}
                    className={`absolute left-3 flex h-12 w-[216px] items-center justify-center gap-2 rounded-full border border-white/15 bg-slate-900/75 px-4 text-sm font-semibold shadow-lg backdrop-blur-md transition-colors duration-200 hover:border-current hover:bg-slate-700/90 focus-visible:bg-slate-700/90 focus-visible:border-current focus-visible:outline-white aria-pressed:bg-slate-700/90 active:cursor-grabbing ${position % 2 ? "bottom-5" : "top-5"}`}>
                    <item.icon className="shrink-0" size={18} aria-hidden="true" />
                    <span className="truncate text-white">{item.shortTitle}</span>
                  </button>
                </div>
              )
            })}
          </div>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 backdrop-blur-[5px] [mask-image:linear-gradient(to_right,black,transparent_10%,transparent_90%,black)]" />
      </div>
      <div className="mx-auto mt-2 flex w-fit items-center gap-4 rounded-full border border-white/10 bg-[#141212]/90 p-1 text-white/70 shadow-lg backdrop-blur-md">
        <button type="button" aria-label="Previous project" onClick={() => move(-1)}
          className="rounded-full p-3 transition-colors hover:bg-white/10 hover:text-white"><ArrowLeft size={18} /></button>
        <span className="font-mono text-sm">{String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
        <button type="button" aria-label="Next project" onClick={() => move(1)}
          className="rounded-full p-3 transition-colors hover:bg-white/10 hover:text-white"><ArrowRight size={18} /></button>
      </div>
    </div>
  )
}

export default function Projects() {
  const [index, setIndex] = useState(0)
  const project = projects[index]
  const reduceMotion = useReducedMotion()

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative z-10 px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <h2 id="projects-title" className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Featured <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Projects</span>
          </h2>
          <a href="https://github.com/arpandutta05?tab=repositories" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border border-white/25 bg-[#141212]/80 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-black">
            <Github size={17} /> All repositories <ArrowUpRight size={15} />
          </a>
        </header>

        <ProjectBranches index={index} onSelect={setIndex} />

        <div id="project-details" aria-live="polite">
          <motion.article key={index} initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}
            className="mt-7 grid items-center gap-7 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
            {project.features ? (
              <div className="rounded-3xl border border-white/10 bg-slate-950 p-6 sm:p-9"
                style={{ backgroundImage: `radial-gradient(ellipse at 25% 85%, ${project.accent}33, transparent 75%)` }}>
                <h4 className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest" style={{ color: project.accent }}>
                  <project.icon aria-hidden="true" /> Key features
                </h4>
                <ul className="mt-5 divide-y divide-white/10 text-sm text-slate-200 sm:text-base">
                  {project.features.map(feature => (
                    <li key={feature} className="flex items-center gap-3 py-2.5">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: project.accent }} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ) : project.liveDemo && (
            <a href={project.liveDemo} target="_blank" rel="noopener noreferrer"
              aria-label={`Open ${project.shortTitle} demo`}
              className="group relative isolate grid min-h-60 place-items-center overflow-hidden rounded-3xl border border-white/10 bg-slate-950 px-4 py-10 sm:min-h-96 sm:px-9">
              <div className="absolute inset-0 -z-10" style={{
                backgroundImage: `radial-gradient(ellipse at 25% 85%, ${project.accent}55, transparent 75%), radial-gradient(#ffffff26 1px, transparent 1px)`,
                backgroundSize: "100% 100%, 18px 18px",
              }} />
              <div className="w-full -rotate-2 overflow-hidden rounded-xl border border-white/20 bg-slate-900 shadow-2xl motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:rotate-0">
                <div className="flex items-center gap-1.5 px-3 py-2.5">
                  <span className="h-2 w-2 rounded-full bg-rose-400" />
                  <span className="h-2 w-2 rounded-full bg-amber-300" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="mx-auto font-mono text-[10px] text-slate-300 sm:text-xs">{new URL(project.liveDemo).hostname}</span>
                  <ArrowUpRight size={15} color={project.accent} />
                </div>
                <img src={project.image} alt={project.shortTitle}
                  className={project.screenshot ? "block w-full" : "aspect-[2/1] w-full bg-white object-contain p-5"} />
              </div>
            </a>
            )}

            <div className="lg:py-6">
              <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest" style={{ color: project.accent }}>
                {String(index + 1).padStart(2, "0")} <span className="h-px w-10 bg-current" /> {project.label}
              </p>
              <h3 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">{project.title}</h3>
              <p className="mt-4 leading-7 text-slate-300">{project.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.tech.map(tech => (
                  <li key={tech} className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-slate-200">{tech}</li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap items-center gap-3 text-sm font-semibold empty:hidden">
                {project.liveDemo && <a href={project.liveDemo} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full bg-white px-5 py-3 text-black transition-colors hover:bg-neutral-200">
                  {project.demoLabel || "Live demo"} <ArrowUpRight size={17} />
                </a>}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border border-white/25 bg-[#141212]/80 px-5 py-3 text-white transition-colors hover:bg-white/15">
                    <Github size={17} /> View code
                  </a>
                )}
              </div>
              <DocumentViewer documents={project.documents} title={project.title} />
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  )
}
