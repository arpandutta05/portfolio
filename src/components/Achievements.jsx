import { Trophy, FileText, Award } from "lucide-react"
import { Button } from "./ui/Button"
import ScrollReveal from "./ScrollReveal"
import { useRef, useState } from "react"

const Achievements = () => {
  const dialog = useRef(null)
  const [selected, setSelected] = useState(null)
  const achievements = [
    {
      title: "Winner JISTech2k23",
      description:
        "Achieved First Position from CSE department at JISTech2k23 for our innovative IoT project Smart Shopping Trolley.",
      icon: Trophy,
      color: "from-yellow-500 to-orange-500",
      bgColor: "from-yellow-500/10 to-orange-500/10",
      type: "Competition",
      fileId: "1b8t73P-b9q2XAUn4AZfVNUchEFVMtpvM",
    },
    {
      title: "Patent Published",
      description: "Published a patent for Smart Shopping Trolley.",
      icon: Award,
      color: "from-purple-500 to-pink-500",
      bgColor: "from-purple-500/10 to-pink-500/10",
      type: "Patent",
      fileId: "1UTV1f5ML3kNK2PserCSP8zrkfl75_2Gr",
    },
    {
      title: "Research Paper Published",
      description: "Published a research paper for DocScribd in LJSREM e-Journal.",
      icon: FileText,
      color: "from-blue-500 to-cyan-500",
      bgColor: "from-blue-500/10 to-cyan-500/10",
      type: "Publication",
      fileId: "1U4w0Aiyi8tSG1OyE-M_7ZBXf17JE0tJZ",
    },
  ]

  return (
    <section id="achievements" className="py-16 sm:py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal animation="fade-up">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
              Achievements & Publications
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-red-400 mx-auto rounded-full"></div>
          </div>
        </ScrollReveal>

        <div className="grid auto-rows-fr grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {achievements.map((achievement, index) => {
            const IconComponent = achievement.icon
            return (
              <ScrollReveal key={index} animation="zoom-in" delay={index * 200}>
                <div className="group relative h-full overflow-hidden rounded-3xl">
                  <div className={`absolute inset-0 bg-gradient-to-br ${achievement.bgColor} opacity-80`}></div>
                  <div className="absolute inset-0 bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl"></div>

                  <div className="relative z-10 flex h-full flex-col p-6 sm:p-8">
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={`w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br ${achievement.color} rounded-full flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}
                      >
                        <IconComponent className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${achievement.color} text-white`}
                      >
                        {achievement.type}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-white mb-3">{achievement.title}</h3>
                    <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-4">{achievement.description}</p>

                    <Button
                      aria-haspopup="dialog"
                      aria-label={`View details for ${achievement.title}`}
                      onClick={() => {
                        setSelected(achievement)
                        dialog.current.showModal()
                      }}
                      variant="outline"
                      size="sm"
                      className="mt-auto w-full bg-transparent border-white/30 text-white hover:bg-white/10 hover:border-white/50 transition-all duration-300"
                    >
                      View Details
                    </Button>
                  </div>

                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${achievement.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-3xl`}
                  ></div>
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="achievement-preview-title"
        onClose={() => setSelected(null)}
        className="m-auto w-[94vw] max-w-5xl rounded-2xl border border-white/15 bg-slate-900 p-0 text-white backdrop:bg-black/80"
      >
        <header className="flex items-center justify-between gap-3 px-4 py-3">
          <h3 id="achievement-preview-title" className="font-semibold">{selected?.title}</h3>
          <Button variant="ghost" onClick={() => dialog.current.close()}>Close</Button>
        </header>
        {selected && (
          <iframe
            title={selected.title}
            src={`https://drive.google.com/file/d/${selected.fileId}/preview`}
            className="block h-[75dvh] w-full border-0"
          />
        )}
      </dialog>
    </section>
  )
}

export default Achievements
