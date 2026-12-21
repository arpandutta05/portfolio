"use client"

import { useCallback, useState } from "react"
import LoadingScreen from "./components/LoadingScreen"
import Hero from "./components/Hero"
import About from "./components/About"
import Education from "./components/Education"
import Achievements from "./components/Achievements"
import Certificates from "./components/Certificates"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Quotes from "./components/Quotes"
import Contact from "./components/Contact"
import Navigation from "./components/Navigation"
import ScrollLadder from "./components/ScrollLadder"
import Monogram from "./components/Monogram"
import MouseTrail from "./components/MouseTrail"
import Hackathons from "./components/Hackathons"
import AnimatedBackground from "./components/AnimatedBackground"

function App() {
  const [contactRequest, setContactRequest] = useState(0)
  // Keep the animated intro as part of the portfolio experience.
  const [isLoading, setIsLoading] = useState(true)
  const finishLoading = useCallback(() => setIsLoading(false), [])

  return (
    <>
      {isLoading && <LoadingScreen onLoadingComplete={finishLoading} />}
      <main className="min-h-screen relative">
        <AnimatedBackground />
        <MouseTrail />
        <Navigation onContact={() => setContactRequest(n => n + 1)} />
        {!isLoading && <ScrollLadder />}
        {!isLoading && <Monogram />}
        {!isLoading && <Hero />}
        <About />
        <Education />
        <Skills />
        <Projects />
        <Hackathons />
         <Achievements /> 
        <Certificates /> 
        <Quotes />
        <Contact contactRequest={contactRequest} />
      </main>
    </>
  )
}

export default App
