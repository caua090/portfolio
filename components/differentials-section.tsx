"use client"

import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

gsap.registerPlugin(ScrollTrigger)

const differentials = [
  {
    icon: "🎯",
    title: "Visão de Produto",
    desc: "O código não é o fim, é o meio. Desenvolvo sistemas orientados a resolver dores reais de negócio."
  },
  {
    icon: "⚡",
    title: "Foco em Performance",
    desc: "Interfaces desenvolvidas para entregar pontuações perfeitas em Core Web Vitals e APIs de respostas ultrarrápidas."
  },
  {
    icon: "🛡️",
    title: "Segurança by Design",
    desc: "O pensamento em cibersegurança e pentest está embutido desde a primeira linha de código."
  },
  {
    icon: "⚙️",
    title: "Backend Robusto",
    desc: "Capacidade de orquestrar servidores Ubuntu, modelar bancos de dados em nuvem e escalar em Docker."
  },
  {
    icon: "🤖",
    title: "Automação Extrema",
    desc: "Eliminação de processos manuais lentos utilizando n8n e protocolos avançados de IoT."
  },
  {
    icon: "🎨",
    title: "Preocupação com UX/UI",
    desc: "Interfaces de usuário que combinam beleza premium com facilidade de uso, aumentando retenção e conversão."
  }
]

export function DifferentialsSection() {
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

    gsap.from(".diff-card", {
      scale: 0.9,
      opacity: 0,
      stagger: 0.1,
      duration: 0.5,
      ease: "back.out(1.5)",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
      },
    })
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} id="diferenciais" className="py-24 px-6 bg-card/10">
      <div className="max-w-6xl mx-auto">
        <h2 className="section-title text-3xl md:text-4xl font-bold text-foreground mb-16 text-center">
          Diferenciais Estratégicos
        </h2>
        
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {differentials.map((item) => (
            <div key={item.title} className="diff-card h-full">
              <Card 
                className="h-full bg-background border-border hover:border-primary/50 transition-all hover:-translate-y-1 shadow-sm hover:shadow-md group"
              >
                <CardHeader>
                  <div className="text-3xl mb-4 group-hover:scale-110 transition-transform origin-left">{item.icon}</div>
                  <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {item.desc}
                  </p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
