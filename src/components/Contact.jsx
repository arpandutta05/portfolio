import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, Check, Copy, Github, Instagram, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react"
import { FaXTwitter } from "react-icons/fa6"
import "./Contact.css"

const email = "arpandutta.in@gmail.com"
const socials = [
  { label: "LinkedIn", icon: Linkedin, href: "https://linkedin.com/in/arpandutta2k26" },
  { label: "GitHub", icon: Github, href: "https://github.com/arpandutta05" },
  { label: "X", icon: FaXTwitter, href: "https://x.com/romioarpan" },
  { label: "Instagram", icon: Instagram, href: "https://www.instagram.com/romio.arpan/" },
]

function EmailCopy() {
  const [notice, setNotice] = useState("")
  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(""), 2200)
    return () => clearTimeout(timer)
  }, [notice])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setNotice("Email copied")
    } catch {
      setNotice("Select the email to copy it")
    }
  }

  return (
    <div className="relative">
      <button type="button" className="contact-icon" onClick={copy} title="Copy email" aria-label="Copy email">
        {notice === "Email copied" ? <Check size={16} /> : <Copy size={16} />}
      </button>
      <span role="status" className="absolute bottom-full right-0 z-10 mb-1 whitespace-nowrap rounded-lg bg-indigo-700 px-3 py-2 text-xs text-indigo-50 empty:hidden">{notice}</span>
    </div>
  )
}

export default function Contact({ contactRequest }) {
  const formRef = useRef(null)
  const opener = useRef(null)
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState(false)
  const [status, setStatus] = useState("idle")

  function closeForm(sent) {
    setOpen(false)
    setStatus(sent ? "sent" : "idle")
    setDraft(false)
    requestAnimationFrame(() => opener.current?.focus())
  }

  function updateDraft(event) {
    const field = event.target
    field.setCustomValidity("")
    setDraft(Array.from(new FormData(event.currentTarget).values()).some(value => value.trim()))
    setStatus("idle")
  }

  async function submit(event) {
    event.preventDefault()
    if (status === "sending") return
    const form = event.currentTarget
    const data = new FormData(form)
    if (![...data.values()].some(value => value.trim())) {
      form.reset()
      closeForm(false)
      return
    }
    for (const field of form.querySelectorAll("[required]")) {
      field.setCustomValidity(field.value.trim() ? "" : "Please fill in this required field.")
    }
    if (!form.reportValidity()) return

    setStatus("sending")
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      })
      if (!response.ok) throw new Error("Delivery failed")
      form.reset()
      closeForm(true)
    } catch {
      setStatus("error")
    }
  }

  useEffect(() => {
    if (contactRequest) setOpen(true)
  }, [contactRequest])

  useEffect(() => {
    if (!open) return
    formRef.current.elements.namedItem("Name").focus({ preventScroll: true })
    formRef.current.scrollIntoView({
      block: "start",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    })
  }, [open, contactRequest])

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative px-4 pb-28 pt-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 id="contact-title" className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Let's <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text font-serif italic tracking-normal text-transparent">connect.</span>
          </h2>
          <p className="flex items-center gap-2 text-sm text-slate-300">
            <MapPin size={16} className="text-purple-400" /> Kolkata, West Bengal, India
          </p>
        </header>

        <div className="contact-panel grid overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl lg:grid-cols-[2fr_3fr]">
          <div className="contact-profile flex min-w-0 flex-col justify-center gap-6 p-5 sm:p-9 lg:p-10">
            <div className="relative mx-auto w-full max-w-[19rem] -rotate-2 rounded-2xl bg-white/10 p-1.5 shadow-xl ring-1 ring-white/20 motion-safe:transition-transform motion-safe:hover:rotate-0">
              <img src="/img/AD_Coder.jpeg" width="1254" height="1254" loading="lazy"
                alt="Illustration of Arpan coding beside a sleeping cat" className="block w-full rounded-xl" />
              <span aria-hidden="true" className="absolute -top-2 left-1/2 h-5 w-20 -translate-x-1/2 rotate-6 bg-amber-100/70 shadow-sm backdrop-blur-sm" />
            </div>
            <div className="mx-auto w-full max-w-sm">
              <div className="flex items-center justify-between gap-1">
                <a className="contact-link min-w-0" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`} target="_blank" rel="noopener noreferrer">
                  <Mail size={18} /><span className="break-all">{email}</span>
                </a>
                <EmailCopy />
              </div>
              <a className="contact-link justify-between" href="tel:+919547835404">
                <Phone size={18} /><span className="flex-1">+91 95478 35404</span><ArrowUpRight size={17} className="mr-3" />
              </a>
              <div className="mt-4 flex justify-between gap-2 border-t border-white/15 pt-5">
                {socials.map(({ label, icon: Icon, href }) => (
                  <a key={label} className="contact-icon" href={href} title={label} aria-label={label} target="_blank" rel="noopener noreferrer">
                    <Icon size={19} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div hidden={open} className="self-center p-6 sm:p-12">
            <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">Ready to Start Something Amazing?!</h3>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Whether you have a project in mind, want to collaborate, or just want to say hello, I'm always excited to connect with fellow developers and innovators.
            </p>
            <button ref={opener} type="button" aria-controls="message-form" aria-expanded={open}
              onClick={() => { setStatus("idle"); setOpen(true) }}
              className="mt-6 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3.5 font-semibold text-white shadow-lg hover:brightness-110">
              Send Message <Send size={18} />
            </button>
            <div aria-live="polite" aria-atomic="true" className="mt-8 border-t border-white/15 pt-6">
              {status === "sent" ? (
                <>
                  <h3 className="text-3xl font-bold tracking-tight text-emerald-400 sm:text-4xl">Thank you! 💜</h3>
                  <p className="mt-4 text-slate-300">Your message was sent. I’m glad you stopped by!</p>
                </>
              ) : (
                <div lang="hi-Latn">
                  <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">Chale ja rahe ho kya? 👀</h3>
                  <p className="mt-4 text-lg text-slate-300">Ek “hi” toh bolte jao!</p>
                </div>
              )}
            </div>
          </div>

          <form hidden={!open} noValidate onSubmit={submit} onInput={updateDraft}
            aria-busy={status === "sending"} data-draft={draft}
            ref={formRef} id="message-form" action="https://formspree.io/f/xovldvqk" method="POST"
            aria-labelledby="message-title" className="min-w-0 scroll-mt-20 p-5 sm:p-9 lg:p-12">
            <h3 id="message-title" className="text-2xl font-bold tracking-tight sm:text-3xl">Send me a message</h3>
            <p className="mt-2 leading-6 text-slate-300">Have a project in mind or a question about my work? I’d love to hear from you.</p>
            <fieldset disabled={status === "sending"} className="mt-7 grid min-w-0 gap-5 sm:grid-cols-2">
              <label>Your name <strong aria-hidden="true">*</strong>
                <input name="Name" autoComplete="name" placeholder="Full name" required />
              </label>
              <label>Email <strong aria-hidden="true">*</strong>
                <input type="email" name="Mail" autoComplete="email" placeholder="you@example.com" required />
              </label>
              <label>Phone <span>(optional)</span>
                <input type="tel" name="Phone No" autoComplete="tel" placeholder="Your number" />
              </label>
              <label>Subject <span>(optional)</span>
                <input name="Feedback / Reason" placeholder="What’s this about?" />
              </label>
              <label className="sm:col-span-2">Message <strong aria-hidden="true">*</strong>
                <textarea name="Message" rows={5} placeholder="Tell me a little about your idea…" required />
              </label>
            </fieldset>
            <p className="mt-4 text-sm text-slate-300" id="submit-hint">
              <strong>* Required</strong> · {draft ? "Complete the required fields to send." : "Submit closes the empty form."}
            </p>
            {status === "error" && (
              <p role="alert" className="mt-3 text-sm">Your message couldn’t be sent. Please try again or email me directly.</p>
            )}
            <button type="submit" disabled={status === "sending"} aria-describedby="submit-hint"
              className="mt-5 flex w-full items-center justify-center gap-3 rounded-full px-6 py-3.5 font-semibold text-white shadow-lg transition-colors hover:brightness-110 disabled:opacity-70">
              {status === "sending" ? "Sending…" : "Submit"} <Send size={18} />
            </button>
          </form>
        </div>
        <footer className="mt-8 text-center text-sm text-slate-300">
          © {new Date().getFullYear()} Arpan Dutta · Crafted with code and chai
        </footer>
      </div>
    </section>
  )
}
