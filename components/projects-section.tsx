"use client"

import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    title: "Visoflex360",
    description: "Sistema avançado de monitoramento IoT para portas automáticas com comunicação M2M bidirecional e dashboards em tempo real.",
    tags: ["Node.js", "React", "MQTT", "Redis"],
    theme: "hover:shadow-[0_0_30px_rgba(34,197,94,0.15)] hover:border-green-500/50",
    titleTheme: "group-hover:text-green-400",
  },
  {
    title: "Croissant & Cia",
    description: "Plataforma de e-commerce sob medida de alta performance com motor de busca inteligente e integração de estoque.",
    tags: ["Next.js", "NestJS", "PostgreSQL", "Tailwind CSS"],
    theme: "hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] hover:border-blue-500/50",
    titleTheme: "group-hover:text-blue-400",
  },
  {
    title: "SFJ Mecânica",
    description: "Plataforma de gestão corporativa multi-tenant, visibilidade de fluxo de caixa e controle de acesso (RBAC) granular.",
    tags: ["Next.js", "Node.js", "PostgreSQL", "Docker"],
    theme: "hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] hover:border-purple-500/50",
    titleTheme: "group-hover:text-purple-400",
  },
  {
    title: "Consultoria de Segurança e Pentest",
    description: "Auditoria proativa de segurança (White-hat), interceptação de tráfego, mitigação de riscos e hardening de aplicações web.",
    tags: ["Pentest", "Tráfego de Rede", "Code Review", "Linux"],
    theme: "hover:shadow-[0_0_30px_rgba(239,68,68,0.15)] hover:border-red-500/50 font-mono",
    titleTheme: "group-hover:text-red-400 font-mono",
  },
]

export function ProjectsSection() {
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

    gsap.from(".project-card", {
      y: 80,
      opacity: 0,
      stagger: 0.2,
      duration: 0.7,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
      },
    })
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} id="projetos" className="py-20 px-6 bg-card/30">
      <div className="max-w-5xl mx-auto">
        <h2 className="section-title text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
          Projetos em Destaque
        </h2>
        
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <div key={project.title} className="project-card h-full">
              <Card 
                className={`h-full bg-card/20 backdrop-blur-md border-border/50 transition-all duration-500 group overflow-hidden relative ${project.theme}`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <CardHeader>
                  <CardTitle className={`text-2xl text-foreground transition-colors duration-300 ${project.titleTheme}`}>
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <CardDescription className="text-muted-foreground text-base leading-relaxed">
                    {project.description}
                  </CardDescription>
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-border/30">
                    {project.tags.map((tag) => (
                      <Badge 
                        key={tag} 
                        variant="outline" 
                        className="text-xs font-medium bg-background/50 backdrop-blur-sm border-border/50"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
