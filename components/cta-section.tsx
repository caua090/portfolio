"use client"

import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function CtaSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (contentRef.current) {
      gsap.from(contentRef.current.children, {
        y: 40,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      })
    }
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} id="contato" className="py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-64 bg-primary/20 blur-[120px] rounded-full pointer-events-none" />

      <div ref={contentRef} className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">
          Pronto para escalar sua próxima grande ideia?
        </h2>

        <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto">
          Sistemas legados, gargalos de performance e interfaces comuns custam caro para o seu negócio. Vamos construir a solução tecnológica de alto nível que sua empresa exige.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <a
            href="mailto:cauapadua17@gmail.com"
            className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-medium text-lg hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(37,99,235,0.4)]"
          >
            Iniciar Projeto
          </a>
          <a
            href="https://www.linkedin.com/in/caua-padua-marcelino/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 border border-border bg-background/50 backdrop-blur-sm text-foreground rounded-lg font-medium text-lg hover:bg-secondary transition-all hover:scale-105 active:scale-95"
          >
            Conectar no LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}
