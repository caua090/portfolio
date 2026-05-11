"use client"

import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Badge } from "@/components/ui/badge"

gsap.registerPlugin(ScrollTrigger)

const skillCategories = [
  {
    title: "Frontend",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Shadcn/UI"],
    description: "Criação de interfaces ultra-rápidas, pixel-perfect e acessíveis, com foco em Core Web Vitals e experiências imersivas."
  },
  {
    title: "Backend & Arquitetura",
    skills: ["Node.js", "NestJS", "APIs REST", "Arquitetura de Software"],
    description: "Desenvolvimento de serviços robustos, arquiteturas orientadas a microsserviços e APIs tipadas de alta disponibilidade."
  },
  {
    title: "Dados & Cache",
    skills: ["PostgreSQL", "MySQL", "Redis"],
    description: "Modelagem de dados complexa, queries otimizadas e estratégias de cache para performance em escala."
  },
  {
    title: "Infraestrutura & DevOps",
    skills: ["Ubuntu Server", "Docker"],
    description: "Provisionamento de servidores, conteinerização de aplicações e deployments contínuos e resilientes."
  },
  {
    title: "IoT & Automação",
    skills: ["n8n", "MQTT", "Integrações"],
    description: "Automação de processos empresariais (RPA) e comunicação de baixíssima latência entre hardwares e sistemas (Machine-to-Machine)."
  },
  {
    title: "Segurança & Pentest",
    skills: ["Cibersegurança Aplicada", "Análise de Vulnerabilidades"],
    description: "Engenharia de software orientada a security by design, identificação proativa de brechas e mitigação de riscos."
  },
]

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(() => {
    gsap.from(".section-title", {
      y: 50,
      opacity: 0,
      duration: 0.6,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 85%",
      },
    })

    gsap.from(".skill-card", {
      y: 60,
      opacity: 0,
      stagger: 0.15,
      duration: 0.6,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
      },
    })
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} id="habilidades" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="section-title text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
          Habilidades
        </h2>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <div key={category.title} className="skill-card">
              <div 
                className="h-full space-y-4 p-6 rounded-2xl bg-card/30 border border-border backdrop-blur-sm hover:bg-card/50 hover:border-primary/50 transition-all duration-300"
              >
                <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {category.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {category.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {category.skills.map((skill) => (
                    <Badge 
                      key={skill} 
                      variant="secondary"
                      className="px-3 py-1 text-xs bg-secondary/50 text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
