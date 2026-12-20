import { Code, Database, Wrench, Layers } from "lucide-react"
import { FaJava } from "react-icons/fa"
import { VscVscode } from "react-icons/vsc"
import {
  SiC, SiCplusplus, SiPython, SiJavascript, SiTypescript, SiHtml5, SiCss3, SiReact, SiNodedotjs,
  SiMongodb, SiMysql, SiSupabase, SiGooglecolab, SiGit, SiGithub, SiRender,
} from "react-icons/si"
import ScrollReveal from "./ScrollReveal"
import { motion, useReducedMotion } from "framer-motion"

function VercelLogo({ size, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...props}>
      <circle cx="12" cy="12" r="11.5" fill="black" stroke="white" strokeOpacity=".35" />
      <path d="M12 4.8 19.2 17.2H4.8Z" fill="white" stroke="white" strokeLinejoin="round" />
    </svg>
  )
}

const categories = [
  {
    title: "Languages",
    icon: Code,
    accent: "bg-cyan-400/10 text-cyan-300 ring-cyan-400/20",
    skills: [
      ["C", SiC, "text-blue-300"],
      ["C++", SiCplusplus, "text-blue-400"],
      ["Java", FaJava, "text-orange-300"],
      ["Python", SiPython, "text-yellow-300"],
      ["JavaScript", SiJavascript, "text-yellow-300"],
      ["TypeScript", SiTypescript, "text-blue-400"],
    ],
  },
  {
    title: "Web Technologies",
    icon: Layers,
    accent: "bg-purple-400/10 text-purple-300 ring-purple-400/20",
    skills: [
      ["HTML", SiHtml5, "text-orange-400"],
      ["CSS", SiCss3, "text-sky-400"],
      ["React", SiReact, "text-cyan-300"],
      ["Node.js", SiNodedotjs, "text-green-400"],
    ],
  },
  {
    title: "Databases & Storage",
    icon: Database,
    accent: "bg-emerald-400/10 text-emerald-300 ring-emerald-400/20",
    skills: [
      ["MongoDB", SiMongodb, "text-green-400"],
      ["MySQL", SiMysql, "text-sky-300"],
      ["Supabase", SiSupabase, "text-emerald-400"],
    ],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    accent: "bg-amber-400/10 text-amber-300 ring-amber-400/20",
    skills: [
      ["VS Code", VscVscode, "text-sky-400"],
      ["Google Colab", SiGooglecolab, "text-amber-400"],
      ["Git", SiGit, "text-orange-400"],
      ["GitHub", SiGithub, "text-white"],
      ["Vercel", VercelLogo, "shrink-0"],
      ["Render", SiRender, "rounded bg-white p-0.5 text-black"],
    ],
  },
]

export default function Skills() {
  const reduceMotion = useReducedMotion()
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative px-4 py-16 sm:py-20">
      <div className="relative z-10 mx-auto max-w-6xl">
        <ScrollReveal>
          <header className="mb-8 text-center sm:mb-12">
            <h2 id="skills-title" className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl lg:text-5xl">
              Skills &amp; Technologies
            </h2>
            <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-blue-400 to-pink-400" />
          </header>
        </ScrollReveal>

        <div className="divide-y divide-white/10 overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 shadow-xl backdrop-blur-md">
          {categories.map(({ title, icon: Icon, accent, skills }, index) => (
            <motion.div
              key={title}
              initial={reduceMotion ? false : "hidden"}
              whileInView="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    duration: 0.2,
                    delayChildren: categories.slice(0, index).reduce((sum, row) => sum + row.skills.length, 0) * 0.09,
                    staggerChildren: 0.09,
                  },
                },
              }}
              viewport={{ once: true, amount: 0.15 }}
              className="grid items-center gap-4 p-5 transition-colors hover:bg-white/[0.025] sm:p-7 xl:grid-cols-[16rem_1fr] xl:gap-8 xl:p-8"
            >
              <h3 className="flex items-center gap-3 text-base font-semibold text-white sm:text-lg">
                <span className={`rounded-xl p-3 ring-1 ring-inset ${accent}`}>
                  <Icon aria-hidden="true" size={22} />
                </span>
                {title}
              </h3>
              <ul className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap xl:gap-3">
                {skills.map(([name, Logo, color]) => (
                  <motion.li
                    key={name}
                    variants={{
                      hidden: { opacity: 0, y: 8 },
                      visible: { opacity: 1, y: 0 },
                    }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  >
                    <span className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm font-medium text-slate-100 transition duration-200 motion-safe:hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/10">
                      <Logo aria-hidden="true" className={color} size={20} />
                      {name}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
