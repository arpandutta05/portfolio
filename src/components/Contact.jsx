import { Mail, Phone, Linkedin, Github, MapPin, Send } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { Button } from "./ui/Button"
import { Card, CardContent } from "./ui/Card"
import ScrollReveal from "./ScrollReveal"
import { Instagram } from "react-feather"

const Contact = ({ contactRequest }) => {
  const [showForm, setShowForm] = useState(false)

  const formRef = useRef(null)
  const handledRequest = useRef(0)

  useEffect(() => {
    if (!contactRequest || handledRequest.current === contactRequest) return
    if (!showForm) {
      setShowForm(true)
      return
    }
    handledRequest.current = contactRequest
    formRef.current.querySelector("input").focus({ preventScroll: true })
    formRef.current.scrollIntoView({
      block: "start",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    })
  }, [contactRequest, showForm])

  const contactInfo = [
    {
      icon: Phone,
      label: "Phone",
      value: "+91-9547835404",
      href: "tel:+919547835404",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Mail,
      label: "Mail",
      value: "arpandutta.in@gmail.com",
      href: "https://mail.google.com/mail/?view=cm&fs=1&to=arpandutta.in@gmail.com",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "arpandutta2k26",
      href: "https://linkedin.com/in/arpandutta2k26",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "arpandutta05",
      href: "https://github.com/arpandutta05",
      color: "from-orange-500 to-red-500",
    },
    {
      icon:() => (
    <img
      src="https://img.icons8.com/ios7/512/FFFFFF/twitterx.png" // replace with your actual image path
      alt="X"
      className="w-6 h-6 object-contain"
    />
  ),
      label: "X (Twitter)",
      value: "romioarpan",
      href: "https://x.com/romioarpan",
      color: "from-gray-800 to-black",
    },
    {
      icon: Instagram,
      label: "Instagram",
      value: "romio.arpan",
      href: "https://www.instagram.com/romio.arpan/",
      color: "from-pink-500 via-red-500 to-yellow-500",
    },
  ]

  return (
    <section
      id="contact"
      className="py-10 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 relative overflow-hidden"
    >
      {/* Background blobs with responsive positioning and sizing */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[10%] left-[5%] sm:top-20 sm:left-20 w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-[30%] right-[5%] sm:top-40 sm:right-20 w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-[10%] sm:left-40 w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <ScrollReveal animation="fade-up">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent">
              Let's Connect
            </h2>
            <div className="w-16 sm:w-20 md:w-24 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 mx-auto rounded-full"></div>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 mt-4 sm:mt-6 max-w-2xl mx-auto px-2">
              Ready to collaborate on exciting projects or discuss new opportunities?!
              <span className="block mt-1 sm:mt-2">
                I'd love to hear from you!!
              </span>
            </p>
          </div>
        </ScrollReveal>

        {/* Location Card */}
        <ScrollReveal animation="zoom-in" delay={200}>
          <div className="text-center mb-6 sm:mb-8 md:mb-12">
            <Card className="inline-block bg-white/10 backdrop-blur-lg border-white/20 text-white hover:scale-105 transition-all duration-300">
              <CardContent className="p-3 sm:p-4 md:p-6">
                <div className="flex items-center gap-2 sm:gap-3">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400" />
                  <span className="text-sm sm:text-base md:text-lg">Kalyani, West Bengal, India</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </ScrollReveal>

        {/* Contact Info Cards - Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6 mb-8 sm:mb-12 md:mb-16">
          {contactInfo.map((contact, index) => {
            const IconComponent = contact.icon
            return (
              <ScrollReveal key={index} animation="fade-up" delay={300 + index * 100}>
                <Card className="group hover:shadow-2xl transition-all duration-700 border-0 bg-white/10 backdrop-blur-lg border-white/20 hover:scale-105">
                  <CardContent className="p-4 sm:p-6 md:p-8">
                    <div className="flex items-center gap-3 sm:gap-4 md:gap-6">
                      <div
                        className={`bg-gradient-to-br ${contact.color} p-2 sm:p-3 md:p-4 rounded-xl sm:rounded-2xl shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}
                      >
                        <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base sm:text-lg md:text-xl font-bold text-white mb-1 sm:mb-2">{contact.label}</h3>
                        <a
                          href={contact.href}
                          className={`text-gray-300 hover:text-transparent hover:bg-gradient-to-r hover:${contact.color} hover:bg-clip-text transition-all duration-300 text-sm sm:text-base md:text-lg break-all`}
                          target={contact.label !== "Phone" && contact.label !== "Mail" ? "_blank" : undefined}
                          rel="noopener noreferrer"
                        >
                          {contact.value}
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            )
          })}
        </div>

        {/* Call-to-action Card */}
        <ScrollReveal animation="zoom-in" delay={700}>
          <div className="grid items-center gap-8 rounded-3xl border border-white/20 bg-white/10 px-4 py-8 backdrop-blur-lg sm:p-8 lg:grid-cols-[2fr_3fr] lg:gap-12 lg:p-10">
            <div className="relative isolate mx-auto w-full max-w-[17rem] lg:max-w-sm">
              <div aria-hidden="true" className="absolute inset-3 -z-10 rounded-full bg-gradient-to-br from-amber-400/40 to-purple-500/40 blur-2xl" />
              <div className="rotate-2 rounded-2xl border border-white/25 bg-gradient-to-br from-amber-200/60 via-pink-300/25 to-purple-400/50 p-1.5 shadow-xl motion-safe:transition-transform motion-safe:duration-500 motion-safe:hover:rotate-0">
                <img
                  src="/img/AD_Coder.jpeg"
                  alt="Illustration of Arpan coding at his desk with a sleeping cat beside his laptop"
                  width="1254"
                  height="1254"
                  loading="lazy"
                  className="block aspect-square w-full rounded-xl"
                />
                <span aria-hidden="true" className="absolute -top-2 left-1/2 h-5 w-20 -translate-x-1/2 -rotate-6 bg-amber-100/70 shadow-sm backdrop-blur-sm" />
              </div>
            </div>
            <div className="min-w-0 text-center lg:text-left">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 sm:mb-4 md:mb-6">
                Ready to Start Something Amazing?!
              </h3>
              <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-4 sm:mb-6 md:mb-8 max-w-2xl mx-auto">
                Whether you have a project in mind, want to collaborate, or just want to say hello, I'm always excited
                to connect with fellow developers and innovators.
              </p>
              <div className="flex flex-col flex-wrap justify-center gap-3 sm:flex-row sm:gap-4 lg:justify-start">
                <Button
                  size="lg"
                  onClick={() => setShowForm(!showForm)}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 w-full sm:w-auto"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
                <a
                  href="tel:9547835404"
                  className="flex items-center justify-center px-4 sm:px-6 py-2 border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 rounded-lg transform hover:scale-105 transition-all duration-300 w-full sm:w-auto"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Schedule Call
                </a>
              </div>

              {/* Responsive Form */}
              {showForm && (
                <form ref={formRef} id="message-form"
                  action="https://formspree.io/f/xovldvqk"
                  method="POST"
                  className="scroll-mt-28 mt-6 sm:mt-8 grid gap-3 sm:gap-4 text-left max-w-2xl mx-auto"
                >
                  <input
                    type="text"
                    name="Name"
                    placeholder="Your Name : "
                    required
                    className="p-2 sm:p-3 text-sm sm:text-base rounded-md bg-white/10 border border-white/20 text-white placeholder-gray-300"
                  />
                  <input
                    type="tel"
                    name="Phone No"
                    placeholder="Mobile No : "
                    className="p-2 sm:p-3 text-sm sm:text-base rounded-md bg-white/10 border border-white/20 text-white placeholder-gray-300"
                  />
                  <input
                    type="email"
                    name="Mail"
                    placeholder="Mail ID :"
                    required
                    className="p-2 sm:p-3 text-sm sm:text-base rounded-md bg-white/10 border border-white/20 text-white placeholder-gray-300"
                  />
                  <input
                    type="text"
                    name="Feedback / Reason"
                    placeholder="Feedback / Reason :"
                    className="p-2 sm:p-3 text-sm sm:text-base rounded-md bg-white/10 border border-white/20 text-white placeholder-gray-300"
                  />
                  <textarea
                    name="Message"
                    rows={4}
                    placeholder="Message :"
                    required
                    className="p-2 sm:p-3 text-sm sm:text-base rounded-md bg-white/10 border border-white/20 text-white placeholder-gray-300"
                  ></textarea>
                  <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                    Submit
                  </Button>
                </form>
              )}
            </div>
          </div>
        </ScrollReveal>

        {/* Footer */}
        <ScrollReveal animation="fade-up" delay={900}>
          <div className="text-center mt-6 sm:mt-10 md:mt-12 pt-4 sm:pt-6 border-t border-white/20">
            <p className="text-gray-400 text-xs sm:text-sm md:text-base">© 2025 - &lt;Arpan Dutta /&gt; Crafted with ❤️ and lots of ☕</p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default Contact
