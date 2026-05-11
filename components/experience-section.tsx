"use client"

import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

gsap.registerPlugin(ScrollTrigger)

const experiences = [
  {
    type: "Formação",
    title: "Análise e Desenvolvimento de Sistemas",
    institution: "Instituto Presbiteriano Mackenzie",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
        <path d="M6 12v5c3 3 9 3 12 0v-5"/>
      </svg>
    ),
  },
  {
    type: "Certificação",
    title: "Santander Cibersegurança 2025",
    institution: "Santander",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
        <path d="m9 12 2 2 4-4"/>
      </svg>
    ),
  },
  {
    type: "Bootcamp",
    title: "Back-End com Python",
    institution: "Bootcamp Intensivo",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
        <polyline points="16 18 22 12 16 6"/>
        <polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
  },
]

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.from(titleRef.current, {
      y: 50,
      opacity: 0,
      duration: 0.6,
      scrollTrigger: {
        trigger: titleRef.current,
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
    })

    const cards = cardsRef.current?.children
    if (cards) {
      gsap.from(cards, {
        y: 80,
        opacity: 0,
        stagger: 0.2,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      })
    }
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} id="formacao" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 ref={titleRef} className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
          Formação e Experiência
        </h2>
        
        <div ref={cardsRef} className="grid gap-6 md:grid-cols-3">
          {experiences.map((exp) => (
            <Card 
              key={exp.title} 
              className="bg-card border-border hover:border-primary/50 transition-colors"
            >
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="p-2 bg-secondary rounded-lg">
                  {exp.icon}
                </div>
                <div>
                  <p className="text-xs text-primary font-medium uppercase tracking-wider">
                    {exp.type}
                  </p>
                  <CardTitle className="text-base text-foreground mt-1">
                    {exp.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {exp.institution}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
