import { Brain, Code, Cpu } from "lucide-react"
import { lazy, Suspense } from "react"
import { useInView } from "react-intersection-observer"
import ScrollReveal from "./ScrollReveal"

const DotLottieReact = lazy(() =>
  import("@lottiefiles/dotlottie-react").then(module => ({ default: module.DotLottieReact }))
)

const features = [
  {
    icon: Code,
    title: "Web Development",
    description: "Full-stack applications with MERN and Java",
    accent: "bg-cyan-400/10 text-cyan-300 ring-cyan-400/20",
  },
  {
    icon: Brain,
    title: "AI & ML",
    description: "Healthcare applications and predictive models",
    accent: "bg-purple-400/10 text-purple-300 ring-purple-400/20",
  },
  {
    icon: Cpu,
    title: "IoT Projects",
    description: "Connected devices using NodeMCU and ESP32-CAM",
    accent: "bg-emerald-400/10 text-emerald-300 ring-emerald-400/20",
  },
]

export default function About() {
  const { ref, inView } = useInView({ fallbackInView: true })
  return (
    <section id="about" aria-labelledby="about-title" className="relative px-4 py-16 sm:py-20">
      <div className="relative z-10 mx-auto max-w-6xl">
        <ScrollReveal>
          <header className="mb-8 text-center sm:mb-12">
            <h2 id="about-title" className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl lg:text-5xl">
              About Me
            </h2>
            <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-blue-400 to-pink-400" />
          </header>

          <div className="grid overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 shadow-xl backdrop-blur-md md:grid-cols-[2fr_3fr]">
            <div aria-hidden="true" className="relative grid place-items-center overflow-hidden bg-gradient-to-br from-indigo-500/15 via-purple-500/10 to-cyan-500/10">
              <div className="absolute h-2/3 w-2/3 rounded-full bg-indigo-500/20 blur-3xl" />
              <div ref={ref} className="relative aspect-square w-full max-w-[15rem] sm:max-w-xs md:max-w-md">
                <Suspense fallback={null}>
                  {inView && <DotLottieReact
                  src="https://lottie.host/1ea00622-161d-4102-ac33-a449424558de/GgJOf7y2Ka.lottie"
                  loop
                  autoplay
                  className="h-full w-full"
                  />}
                </Suspense>
              </div>
            </div>

            <div className="self-center p-6 sm:p-8 lg:p-12">
              <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                I’m <span className="bg-gradient-to-r from-purple-300 via-pink-300 to-cyan-300 bg-clip-text text-transparent">Arpan Dutta</span>
              </h3>
              <div className="mt-5 space-y-4 leading-7 text-slate-300 lg:text-lg lg:leading-8">
                <p>
                  I build full-stack web applications with the MERN stack and Java.
                  I use Spring Boot and Hibernate for backend services and HTML, CSS,
                  and JavaScript for the interfaces people interact with.
                </p>
                <p>
                  I also build connected devices with NodeMCU and ESP32-CAM.
                  I’m especially interested in how predictive models can help people
                  working in healthcare.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-4">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-amber-300/40" />
                <span className="font-serif text-xl italic text-amber-200">~ Mr. Dutta</span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-5 grid gap-4 md:grid-cols-3 lg:gap-5">
          {features.map(({ icon: Icon, title, description, accent }, index) => (
            <ScrollReveal key={title} delay={index * 100}>
              <div className="flex h-full items-start gap-4 rounded-2xl border border-white/10 bg-slate-900/80 p-5 transition-colors hover:border-white/25 md:flex-col lg:flex-row lg:p-6">
                <div className={`shrink-0 rounded-xl p-3 ring-1 ring-inset ${accent}`}>
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-300">{description}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
