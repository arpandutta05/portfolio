import { useEffect, useRef, useState } from "react"
import { Github, Linkedin, Mail, Phone, Download, ArrowUpRight, Instagram } from "lucide-react"
import { FaXTwitter } from "react-icons/fa6"
import DrivePreview from "./DrivePreview"
import "./Hero.css"

const resume = { title: "Arpan Dutta - Resume", fileId: "1MJvFSRZI61cZL2Oxfn06ImmyYTfQhPFs" }

const socialLinks = [
  [Phone, "Call Arpan", "tel:+919547835404"],
  [Mail, "Email Arpan", "https://mail.google.com/mail/?view=cm&fs=1&to=arpandutta.in@gmail.com"],
  [Linkedin, "LinkedIn", "https://linkedin.com/in/arpandutta2k26"],
  [Github, "GitHub", "https://github.com/arpandutta05"],
  [Instagram, "Instagram", "https://www.instagram.com/romio.arpan/"],
  [FaXTwitter, "X", "https://x.com/romioarpan"],
]

const greeting = "Hello, I'm"
const firstName = "Arpan"
const lastName = "Dutta"
const introLength = greeting.length + firstName.length + lastName.length
const roles = ["Full Stack Developer", "AI Enthusiast", "IoT Explorer"]

function Reveal({ text, count }) {
  const end = Math.max(0, count)
  return <>{text.slice(0, end)}<span className="invisible">{text.slice(end)}</span></>
}

function Portrait() {
  const video = useRef(null)
  const [showVideo, setShowVideo] = useState(false)
  const label = showVideo ? "Show Arpan's photo" : "Play Arpan's video"

  function flip() {
    const player = video.current
    if (showVideo) {
      player.pause()
    } else {
      player.currentTime = 0
      player.play().catch(error => {
        if (error.name !== "AbortError") setShowVideo(false)
      })
    }
    setShowVideo(!showVideo)
  }

  return (
    <button type="button" className="hero-portrait relative mx-auto lg:order-last"
      aria-label={label} title={label} onClick={flip}>
      <span className={showVideo ? "portrait-card flipped" : "portrait-card"}>
        <img src="/img/MyImage_1.jpg" alt="Arpan Dutta" width="864" height="1184" fetchPriority="high" />
        <video ref={video} src="/gif/MyImage.mp4" muted loop playsInline preload="none" aria-hidden="true" />
      </span>
    </button>
  )
}

export default function Hero() {
  const [showResume, setShowResume] = useState(false)
  const [letters, setLetters] = useState(0)
  const [role, setRole] = useState("")

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLetters(introLength)
      setRole(roles.join(" · "))
      return
    }

    let timer
    let count = 0
    let index = 0
    let length = 0
    let erasing = false

    function tick() {
      if (count < introLength) {
        setLetters(++count)
        timer = setTimeout(tick, count === greeting.length ? 80 : 25)
        return
      }

      const current = roles[index]
      length += erasing ? -1 : 1
      setRole(current.slice(0, length))
      if (length === current.length) {
        erasing = true
        timer = setTimeout(tick, 1200)
      } else {
        if (length === 0) {
          index = (index + 1) % roles.length
          erasing = false
        }
        timer = setTimeout(tick, erasing ? 40 : 70)
      }
    }

    tick()
    return () => clearTimeout(timer)
  }, [])

  return (
    <section id="home" className="hero relative isolate flex min-h-svh items-center overflow-hidden px-5 pb-12 pt-24 sm:px-12">
      <div className="relative mx-auto grid w-full max-w-[66rem] items-center gap-8 text-center lg:grid-cols-[1.1fr_1fr] lg:text-left">
        <Portrait />
        <div>
          <p className="flex items-center justify-center gap-3 font-mono text-sm font-semibold tracking-widest text-cyan-300 lg:justify-start">
            <span className="h-px w-9 bg-current" />
            <span><Reveal text={greeting} count={letters} /></span>
          </p>
          <h1 className="hero-name" aria-label="Arpan Dutta">
            <Reveal text={firstName} count={letters - greeting.length} />{" "}
            <span className="hero-surname"><Reveal text={lastName} count={letters - greeting.length - firstName.length} /></span>
          </h1>
          <h2 className="mt-5 min-h-7 text-xl font-semibold tracking-tight sm:min-h-8 sm:text-2xl" aria-label={roles.join(", ")}>
            {role}
          </h2>
          <div className="hero-actions mt-7 flex flex-wrap justify-center gap-3 text-sm font-semibold lg:justify-start">
            <a className="hero-projects" href="https://github.com/arpandutta05?tab=repositories" target="_blank" rel="noopener noreferrer">
              View Projects <ArrowUpRight size={18} />
            </a>
            <div className="flex items-center rounded-full border border-purple-400/40 bg-white/5">
              <button type="button" aria-haspopup="dialog" onClick={() => setShowResume(true)} className="pl-5 pr-3">
                View Resume
              </button>
              <span className="h-5 w-px bg-purple-400/40" />
              <a href={`https://drive.google.com/uc?export=download&id=${resume.fileId}`} className="w-11" aria-label="Download resume" title="Download resume">
                <Download size={17} />
              </a>
            </div>
          </div>
          <div className="mt-6 flex justify-center gap-1 lg:-ml-3 lg:justify-start">
            {socialLinks.map(([Icon, label, href]) => (
              <a key={label} href={href} aria-label={label} title={label} target="_blank" rel="noopener noreferrer"
                className="grid h-11 w-11 place-items-center rounded-full text-slate-300 transition hover:-translate-y-1 hover:bg-purple-400/15 hover:text-cyan-300">
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <DrivePreview file={showResume ? resume : null} onClose={() => setShowResume(false)} />
    </section>
  )
}
