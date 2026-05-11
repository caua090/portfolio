"use client"

import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function AboutSection() {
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

    gsap.from(".about-content > p", {
      y: 40,
      opacity: 0,
      stagger: 0.2,
      duration: 0.6,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
      },
    })

    gsap.from(".process-item", {
      x: -40,
      opacity: 0,
      stagger: 0.2,
      duration: 0.6,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
      },
    })
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} id="sobre" className="py-24 px-6 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <h2 className="section-title text-3xl md:text-5xl font-bold text-foreground mb-16 text-center tracking-tight">
          A tecnologia não é apenas código; <br className="hidden md:block" />
          <span className="text-primary">é a espinha dorsal de negócios escaláveis.</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-16">
          <div className="about-content space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              Sou <strong className="text-foreground">Cauã Marcelino</strong>, desenvolvedor de software em constante evolução técnica  Minha jornada na tecnologia é impulsionada pela busca incansável por excelência arquitetural e pela resolução de problemas complexos do mundo real.
            </p>
            <p>
              Não apenas escrevo código; eu projeto <strong className="text-foreground">ecossistemas digitais integrados</strong> que englobam desde a interface do usuário (UI) até a infraestrutura de servidores, automação IoT e segurança da informação.
            </p>
            <p>
              Meu principal diferencial reside na <strong className="text-primary">visão ponta a ponta</strong>. Entendo perfeitamente como um banco de dados otimizado, uma API resiliente e um frontend responsivo devem se comunicar para entregar performance absoluta.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-8">Processo de Engenharia</h3>
            <div className="space-y-8">
              {[
                { step: "01", title: "Análise & Arquitetura", desc: "Mapeamento de requisitos, modelagem de BD e desenho da infraestrutura." },
                { step: "02", title: "Desenvolvimento", desc: "Clean Code e SOLID. Criação de APIs resilientes e UI componentizada." },
                { step: "03", title: "Automação & IoT", desc: "Fluxos RPA (n8n), MQTT e sincronização entre ecossistemas." },
                { step: "04", title: "Segurança & Deploy", desc: "Hardening de endpoints, CI/CD, Ubuntu/Docker e observabilidade." }
              ].map((item) => (
                <div key={item.step} className="process-item flex gap-6 group">
                  <div className="text-2xl font-bold text-border group-hover:text-primary transition-colors">
                    {item.step}
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-foreground mb-1">{item.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
