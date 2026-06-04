"use client"

import { motion } from "framer-motion"
import { BookMarked, Scale, FileText, AlertTriangle, Gavel, Shield } from "lucide-react"
import { useState } from "react"

const artigos = [
  {
    icon: BookMarked,
    titulo: "Principio da Legalidade",
    artigo: "Art. 1",
    textoCompleto: `Nao ha crime sem lei anterior que o defina, nem pena sem previa cominacao legal.

Este principio fundamental do Direito Penal, tambem conhecido como "nullum crimen, nulla poena sine lege", estabelece que nenhuma pessoa pode ser punida por um ato que nao estava previsto como crime no momento em que foi praticado.

No ambito militar, este principio garante que os militares so podem ser responsabilizados penalmente por condutas expressamente tipificadas no Codigo Penal Militar, assegurando a seguranca juridica e a previsibilidade das consequencias de seus atos.`,
    categoria: "Principios Fundamentais"
  },
  {
    icon: Scale,
    titulo: "Lei Penal Militar no Tempo",
    artigo: "Art. 2",
    textoCompleto: `Ninguem pode ser punido por fato que lei posterior deixa de considerar crime, cessando, em virtude dela, a propria vigencia de sentenca condenatoria irrecorrivel, salvo quanto aos efeitos de natureza civil.

Paragrafo unico. A lei posterior que, de qualquer outro modo, favorece o agente, aplica-se retroativamente, ainda quando ja tenha sobrevindo sentenca condenatoria irrecorrivel.

Este artigo consagra o principio da retroatividade da lei mais benefica, garantindo que mudancas legislativas favoraveis ao reu sejam aplicadas mesmo a situacoes ja julgadas.`,
    categoria: "Principios Fundamentais"
  },
  {
    icon: FileText,
    titulo: "Crimes Militares em Tempo de Paz",
    artigo: "Art. 9",
    textoCompleto: `Consideram-se crimes militares, em tempo de paz:

I - os crimes de que trata este Codigo, quando definidos de modo diverso na lei penal comum, ou nela nao previstos, qualquer que seja o agente, salvo disposicao especial;

II - os crimes previstos neste Codigo e os previstos na legislacao penal, quando praticados:
a) por militar em situacao de atividade ou assemelhado, contra militar na mesma situacao ou assemelhado;
b) por militar em situacao de atividade ou assemelhado, em lugar sujeito a administracao militar, contra militar da reserva, ou reformado, ou assemelhado, ou civil;
c) por militar em servico ou atuando em razao da funcao, em comissao de natureza militar, ou em formatura, ainda que fora do lugar sujeito a administracao militar contra militar da reserva, ou reformado, ou civil;

III - os crimes praticados por militar da reserva, ou reformado, ou por civil, contra as instituicoes militares.`,
    categoria: "Aplicacao da Lei"
  },
  {
    icon: AlertTriangle,
    titulo: "Crimes Militares em Tempo de Guerra",
    artigo: "Art. 10",
    textoCompleto: `Consideram-se crimes militares, em tempo de guerra:

I - os especialmente previstos neste Codigo para o tempo de guerra;

II - os crimes militares previstos para o tempo de paz;

III - os crimes previstos neste Codigo, embora tambem o sejam com igual definicao na lei penal comum ou especial, quando praticados, qualquer que seja o agente:
a) em territorio nacional, ou estrangeiro, militarmente ocupado;
b) em qualquer lugar, se comprometem ou podem comprometer a preparacao, a eficiencia ou as operacoes militares ou, de qualquer outra forma, atentam contra a seguranca externa do Pais ou podem expo-la a perigo;

IV - os crimes definidos na lei penal comum ou especial, embora nao previstos neste Codigo, quando praticados em zona de efetivas operacoes militares ou em territorio estrangeiro, militarmente ocupado.

O tempo de guerra implica em maior rigor na aplicacao das penas e na tipificacao de condutas.`,
    categoria: "Aplicacao da Lei"
  },
  {
    icon: Gavel,
    titulo: "Das Penas Principais",
    artigo: "Art. 55",
    textoCompleto: `As penas principais sao:

a) morte;
b) reclusao;
c) detencao;
d) prisao;
e) impedimento;
f) suspensao do exercicio do posto, graduacao, cargo ou funcao;
g) reforma.

A pena de morte e prevista apenas para crimes cometidos em tempo de guerra, como traicao, espionagem e outros crimes graves contra a seguranca nacional. 

As penas de reclusao e detencao sao as mais comuns, sendo aplicadas conforme a gravidade do crime e as circunstancias de sua pratica.

A reforma e aplicada como pena acessoria em determinados casos, importando na passagem do militar para a inatividade.`,
    categoria: "Das Penas"
  },
  {
    icon: Shield,
    titulo: "Das Penas Acessorias",
    artigo: "Art. 98",
    textoCompleto: `Sao penas acessorias:

I - a perda de posto e patente;
II - a indignidade para o oficialato;
III - a incompatibilidade com o oficialato;
IV - a exclusao das forcas armadas;
V - a perda da funcao publica, ainda que eletiva;
VI - a inabilitacao para o exercicio de funcao publica;
VII - a suspensao do patrio poder, tutela ou curatela;
VIII - a suspensao dos direitos politicos.

As penas acessorias sao automaticamente aplicadas quando da condenacao por determinados crimes, conforme disposto no codigo.

A perda do posto e patente representa uma das consequencias mais graves para o oficial, resultando na baixa do servico ativo com todas as implicacoes decorrentes.`,
    categoria: "Das Penas"
  }
]

const categorias = ["Todos", "Principios Fundamentais", "Aplicacao da Lei", "Das Penas"]

export function ArtigosSection() {
  const [categoriaAtiva, setCategoriaAtiva] = useState("Todos")
  const [artigoExpandido, setArtigoExpandido] = useState<number | null>(null)

  const artigosFiltrados = categoriaAtiva === "Todos" 
    ? artigos 
    : artigos.filter(a => a.categoria === categoriaAtiva)

  return (
    <section id="artigos" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-4 border border-accent/20">
            Artigos Completos
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Principais Artigos do CPM
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Texto completo dos artigos fundamentais do Codigo Penal Militar com explicacoes detalhadas.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categorias.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoriaAtiva(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                categoriaAtiva === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {artigosFiltrados.map((artigo, index) => {
            const Icon = artigo.icon
            const isExpanded = artigoExpandido === index

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-card border border-border rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setArtigoExpandido(isExpanded ? null : index)}
                  className="w-full p-6 flex items-center gap-4 text-left hover:bg-muted/50 transition-colors"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold bg-muted text-muted-foreground px-2 py-1 rounded">
                        {artigo.artigo}
                      </span>
                      <span className="text-xs text-accent">{artigo.categoria}</span>
                    </div>
                    <h3 className="text-lg font-bold text-foreground">{artigo.titulo}</h3>
                  </div>
                  <div className={`w-8 h-8 rounded-full bg-muted flex items-center justify-center transition-transform ${isExpanded ? "rotate-180" : ""}`}>
                    <svg className="w-5 h-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>
                
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="border-t border-border"
                  >
                    <div className="p-6 bg-muted/30">
                      <div className="prose prose-invert max-w-none">
                        {artigo.textoCompleto.split('\n\n').map((paragrafo, i) => (
                          <p key={i} className="text-muted-foreground leading-relaxed mb-4 last:mb-0 whitespace-pre-line">
                            {paragrafo}
                          </p>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
