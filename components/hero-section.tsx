"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ChevronDown, Scale, BookOpen, Gavel } from "lucide-react"

export function HeroSection() {
  const scrollToContent = () => {
    document.getElementById("introducao")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-card via-background to-background">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6 border border-primary/20">
              <Gavel className="w-4 h-4" />
              <span className="text-sm font-medium">Decreto-Lei n 1.001, de 21 de outubro de 1969</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight text-balance">
              Codigo Penal{" "}
              <span className="text-primary">Militar</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-4 max-w-xl mx-auto lg:mx-0 text-pretty">
              O Codigo Penal Militar ostenta um corpo autonomo de principios, regido com espirito e diretrizes proprias, 
              preservando diretamente a honra e os valores profissionais das Forcas Armadas.
            </p>

            <p className="text-base text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 text-pretty">
              Preve julgamentos e processos especificos, prescrevendo sancoes severas para os crimes contra a autoridade, 
              a disciplina militar e o dever militar.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={scrollToContent}
                className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors shadow-lg"
              >
                Explorar o Codigo
              </button>
              <a
                href="#quiz"
                className="px-8 py-4 border border-border bg-card text-foreground rounded-lg font-semibold hover:bg-muted transition-colors"
              >
                Testar Conhecimentos
              </a>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-8 mt-12">
              <div className="flex items-center gap-2">
                <Scale className="w-5 h-5 text-primary" />
                <span className="text-sm text-muted-foreground">Justica Militar</span>
              </div>
              <div className="flex items-center gap-2">
                <Gavel className="w-5 h-5 text-accent" />
                <span className="text-sm text-muted-foreground">Disciplina</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" />
                <span className="text-sm text-muted-foreground">Deontologia</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl transform rotate-3" />
              <Image
                src="/images/hero-military.png"
                alt="Balanca da Justica e Martelo"
                width={500}
                height={500}
                className="relative z-10 w-full h-auto rounded-2xl shadow-2xl border border-border"
                priority
              />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <button
            onClick={scrollToContent}
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <span className="text-sm">Saiba mais</span>
            <ChevronDown className="w-6 h-6 animate-bounce" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}
