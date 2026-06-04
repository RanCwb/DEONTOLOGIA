"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ExternalLink, FileText, BookOpen, Scale, Gavel } from "lucide-react"

export function FooterSection() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Gavel className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">CPM</h3>
                <p className="text-xs text-muted-foreground">Decreto-Lei n 1.001/1969</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Pagina educacional sobre o Codigo Penal Militar brasileiro, seus principios fundamentais 
              e a deontologia militar.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="font-bold text-foreground mb-4 flex items-center gap-2">
              <FileText className="w-4 h-4 text-primary" />
              Legislacao Relacionada
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001.htm" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1">
                  Codigo Penal Militar
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://www.planalto.gov.br/ccivil_03/decreto-lei/del1002.htm" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1">
                  Codigo de Processo Penal Militar
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://www.planalto.gov.br/ccivil_03/leis/l6880.htm" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1">
                  Estatuto dos Militares
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1">
                  Constituicao Federal
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="font-bold text-foreground mb-4 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-accent" />
              Temas Abordados
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Principios Fundamentais do CPM</li>
              <li>Crimes Militares em Paz e Guerra</li>
              <li>Sancoes e Penalidades</li>
              <li>Disciplina e Hierarquia Militar</li>
              <li>Deontologia Militar</li>
              <li>Perda de Posto e Patente</li>
              <li>Exclusao das Pracas</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="font-bold text-foreground mb-4 flex items-center gap-2">
              <Scale className="w-4 h-4 text-primary" />
              Valores Militares
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Honra e Integridade</li>
              <li>Disciplina e Obediencia</li>
              <li>Lealdade a Instituicao</li>
              <li>Patriotismo</li>
              <li>Hierarquia</li>
              <li>Dever Militar</li>
              <li>Etica Profissional</li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="border-t border-border pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-sm text-muted-foreground">
                Conteudo educacional baseado no Decreto-Lei n 1.001, de 21 de outubro de 1969.
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Este material tem finalidade exclusivamente educacional e nao substitui a consulta a legislacao oficial.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <a 
                href="https://www.planalto.gov.br/ccivil_03/decreto-lei/del1001.htm" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm text-primary hover:text-primary/80 transition-colors flex items-center gap-1"
              >
                Acessar Lei Completa
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
