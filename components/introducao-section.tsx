"use client"

import { motion } from "framer-motion"
import { BookOpen, FileText, Scale, Gavel } from "lucide-react"

export function IntroducaoSection() {
  return (
    <section id="introducao" className="py-20 bg-card border-y border-border">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4 border border-primary/20">
            Introducao
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Sobre o Codigo Penal Militar
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-background border border-border rounded-2xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground">O que e o CPM?</h3>
            </div>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                O Codigo Penal Militar (CPM) e o diploma legal que define os crimes militares e estabelece 
                as penas aplicaveis aos integrantes das Forcas Armadas e, em determinadas situacoes, a civis 
                que pratiquem crimes contra as instituicoes militares.
              </p>
              <p>
                Instituido pelo Decreto-Lei n 1.001, de 21 de outubro de 1969, o CPM ostenta um corpo autonomo 
                de principios, sendo regido com espirito e diretrizes proprias que visam preservar a hierarquia, 
                a disciplina e os valores essenciais a instituicao militar.
              </p>
              <p>
                O codigo preve julgamentos e processos especificos, distintos da justica comum, garantindo 
                tratamento adequado as peculiaridades da vida militar e aos bens juridicos protegidos pela 
                legislacao castrense.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-background border border-border rounded-2xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                <Scale className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Finalidades do CPM</h3>
            </div>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                O CPM tem como finalidade principal preservar a disciplina militar, fundamento das Forcas 
                Armadas, e proteger os bens juridicos essenciais ao funcionamento da instituicao, como a 
                hierarquia, a autoridade e o dever militar.
              </p>
              <p>
                <strong className="text-foreground">Preserva diretamente a honra e os valores profissionais</strong>, 
                prescrevendo sancoes severas para os crimes contra a autoridade ou a disciplina militar e ao 
                dever militar.
              </p>
              <p>
                Alem disso, o codigo lista os crimes que causam indignacao moral na sociedade militar, entre 
                eles: <strong className="text-primary">traicao, espionagem, covardia, tentativa contra a soberania do pais</strong>, 
                desercao e insubordinacao.
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-primary/5 via-background to-accent/5 border border-border rounded-2xl p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
              <Gavel className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-foreground">Sancoes Previstas</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                <strong className="text-foreground">Perda do Posto e da Patente:</strong> O CPM condena a perda 
                do posto e da patente os oficiais indignos e incompativeis com o oficialato. Esta e uma das 
                sancoes mais graves previstas no codigo, pois representa o afastamento definitivo das funcoes 
                de oficial.
              </p>
              <p>
                <strong className="text-foreground">Art. 99:</strong> A perda de posto e patente resulta da 
                condenacao a pena privativa de liberdade por tempo superior a dois anos, ressalvado o disposto 
                no artigo 98.
              </p>
            </div>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                <strong className="text-foreground">Exclusao das Pracas:</strong> O codigo preve a exclusao das 
                pracas em razao de condenacao a pena privativa de liberdade, por tempo superior a dois anos, 
                representando o desligamento do servico militar ativo.
              </p>
              <p>
                <strong className="text-foreground">Art. 102:</strong> A condenacao da praca a pena privativa 
                de liberdade, por tempo superior a dois anos, importa sua exclusao das forcas armadas.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
