"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { AlertTriangle, Gavel, Award, BookMarked, Shield, FileWarning, Scale } from "lucide-react"

const destaques = [
  {
    icon: BookMarked,
    title: "Principio da Legalidade",
    artigo: "Art. 1",
    texto: "Nao ha crime sem lei anterior que o defina, nem pena sem previa cominacao legal. Este principio fundamental garante a seguranca juridica aos militares.",
  },
  {
    icon: Award,
    title: "Perda do Posto e Patente",
    artigo: "Art. 99",
    texto: "A condenacao da perda de posto e patente resulta da pratica de ato indigno do oficialato ou de incompatibilidade com o exercicio da funcao militar.",
  },
  {
    icon: Shield,
    title: "Exclusao das Pracas",
    artigo: "Art. 102",
    texto: "Condenacao a pena privativa de liberdade por tempo superior a dois anos resulta em exclusao das pracas das forcas armadas.",
  },
  {
    icon: Gavel,
    title: "Crimes Militares em Paz",
    artigo: "Art. 9",
    texto: "Consideram-se crimes militares, em tempo de paz, os crimes de que trata este Codigo quando praticados por militar em situacao de atividade.",
  },
  {
    icon: AlertTriangle,
    title: "Crimes Militares em Guerra",
    artigo: "Art. 10",
    texto: "Consideram-se crimes militares, em tempo de guerra, os especialmente previstos neste Codigo para o tempo de guerra, com penas mais severas.",
  },
  {
    icon: FileWarning,
    title: "Infracoes Disciplinares",
    artigo: "Art. 19",
    texto: "Este Codigo nao compreende as infracoes dos regulamentos disciplinares, que possuem tratamento especifico em legislacao propria.",
  }
]

export function DestaquesSection() {
  return (
    <section id="destaques" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4 border border-primary/20">
            Fundamentos Legais
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Destaques do Codigo Penal Militar
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Principais artigos e disposicoes que regem a conduta e as sancoes no ambito militar brasileiro.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {destaques.map((item, index) => {
            const Icon = item.icon

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold bg-muted text-muted-foreground px-2 py-1 rounded">
                    {item.artigo}
                  </span>
                </div>
                
                <h3 className="text-lg font-bold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.texto}</p>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid md:grid-cols-2 gap-8 items-center bg-card border border-border rounded-2xl p-8"
        >
          <div>
            <Image
              src="/images/justice-scales.png"
              alt="Balanca da Justica e Livros de Lei"
              width={400}
              height={400}
              className="w-full max-w-[350px] mx-auto rounded-xl"
            />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Scale className="w-6 h-6 text-primary" />
              <h3 className="text-2xl font-bold text-foreground">
                Corpo Autonomo de Principios
              </h3>
            </div>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                O Codigo Penal Militar ostenta um corpo autonomo de principios, regido com espirito e 
                diretrizes proprias que o distinguem do direito penal comum.
              </p>
              <p>
                Preserva diretamente a honra e os valores profissionais das Forcas Armadas, prescrevendo 
                sancoes severas para os crimes contra a autoridade, a disciplina militar e o dever militar.
              </p>
              <p>
                A Justica Militar e responsavel por processar e julgar os crimes militares, garantindo 
                tratamento adequado as peculiaridades da vida castrense.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
