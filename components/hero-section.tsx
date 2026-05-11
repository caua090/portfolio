"use client"

import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import { gsap } from "gsap"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null)
  const avatarRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const descriptionRef = useRef<HTMLParagraphElement>(null)
  const buttonsRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } })

    tl.from(avatarRef.current, {
      scale: 0,
      opacity: 0,
      duration: 0.8,
    })
      .from(titleRef.current, {
        y: 40,
        opacity: 0,
        duration: 0.6,
      }, "-=0.3")
      .from(subtitleRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.5,
      }, "-=0.3")
      .from(descriptionRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.5,
      }, "-=0.2")
      .from(buttonsRef.current?.children || [], {
        y: 20,
        opacity: 0,
        stagger: 0.1,
        duration: 0.4,
      }, "-=0.2")
  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="min-h-[80vh] flex flex-col items-center justify-center px-6 py-20">
      <div className="max-w-3xl mx-auto text-center">
        <div ref={avatarRef}>
          <Avatar className="w-28 h-28 mx-auto mb-8 border-2 border-border">
            <AvatarImage src="https://api.dicebear.com/9.x/initials/svg?seed=CPM&backgroundColor=7c3aed" alt="Cauã Pádua Marcelino" />
            <AvatarFallback className="text-2xl bg-primary text-primary-foreground">CPM</AvatarFallback>
          </Avatar>
        </div>

        <h1 ref={titleRef} className="text-4xl md:text-5xl lg:text-7xl font-bold text-foreground mb-6 text-balance tracking-tight">
          Engenharia de Software para o Futuro: <span className="text-primary">Escalabilidade, Performance e Inovação.</span>
        </h1>

        <p ref={subtitleRef} className="text-xl md:text-2xl text-foreground/80 font-medium mb-6 text-balance">
          Construindo arquiteturas robustas e experiências digitais premium que transformam complexidade técnica em resultados de negócios. Especialista em Full Stack, Automação e Infraestrutura.
        </p>

        <p ref={descriptionRef} className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-3xl mx-auto text-pretty">
          Sou Cauã Marcelino, Desenvolvedor Full Stack . Combino visão estratégica com profundo conhecimento tecnológico para arquitetar, desenvolver e escalar ecossistemas digitais completos.
        </p>

        <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
          <a
            href="#projetos"
            className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(37,99,235,0.3)]"
          >
            Explorar Soluções
          </a>
          <a
            href="#contato"
            className="px-8 py-4 border border-border bg-background/50 backdrop-blur-sm text-foreground rounded-lg font-medium hover:bg-secondary transition-all hover:scale-105 active:scale-95"
          >
            Agendar Reunião
          </a>
        </div>
      </div>
    </section>
  )
}
