"use client"

import { motion } from "framer-motion"
import { Skull, Eye, Ghost, Globe, Crosshair, AlertOctagon, ChevronRight } from "lucide-react"
import { useState } from "react"

const crimes = [
  {
    icon: Skull,
    nome: "Traicao",
    artigos: "Art. 355 a 359",
    descricaoBreve: "Crime que atenta contra a patria, auxiliando o inimigo ou prejudicando as operacoes militares nacionais.",
    textoLei: `Art. 355 - Tomar o nacional armas contra o Brasil ou Estado aliado, ou prestar servico nas forcas armadas de nacao em guerra contra o Brasil:

Pena - morte, grau maximo; reclusao, de vinte anos, grau minimo.

Art. 356 - Entregar ao inimigo ou abandonar, ao seu alcance ou a sua influencia, navio, aeronave, forca ou posicao, engenho de guerra motorizado, provisoes ou qualquer outro elemento de acao militar:

Pena - morte, grau maximo; reclusao, de vinte anos, grau minimo.

Art. 357 - Praticar, na zona de operacoes militares, antes ou durante a guerra:
I - incendio ou destruicao que favorecer o inimigo;
II - ato que cause ou possa causar naufrago ou perda total de navio, aeronave ou engenho de guerra motorizado;
III - ato que prejudique ou comprometa a eficiencia de instalacao militar ou de exploracoes de minas, fabricas ou depositos destinados a servir a defesa nacional.`,
    gravidade: "maxima"
  },
  {
    icon: Eye,
    nome: "Espionagem",
    artigos: "Art. 366 a 369",
    descricaoBreve: "Obter ou revelar informacoes secretas ou confidenciais referentes a seguranca nacional.",
    textoLei: `Art. 366 - Obter ou procurar, para o fim de espionagem militar, documento, noticia ou informacao, cujo conhecimento seja vedado ou o acesso restrito:

Pena - reclusao, de quatro a doze anos.

Paragrafo unico. Se o agente obtiver ou procurar o documento, noticia ou informacao, em zona de operacoes de guerra:

Pena - morte, grau maximo; reclusao, de quinze anos, grau minimo.

Art. 367 - Entrar em entendimento ou pratica de inteligencia com pessoa que exerca atividade de espionagem em proveito de nacao estrangeira:

Pena - reclusao, de quatro a doze anos.

Paragrafo unico. Se o agente entra em entendimento ou pratica a inteligencia em zona de operacoes de guerra:

Pena - morte, grau maximo; reclusao, de quinze anos, grau minimo.`,
    gravidade: "maxima"
  },
  {
    icon: Ghost,
    nome: "Covardia",
    artigos: "Art. 363 a 365",
    descricaoBreve: "Subtrair-se o militar, por covardia, ao cumprimento do dever militar em presenca do inimigo.",
    textoLei: `Art. 363 - Subtrair-se ou tentar subtrair-se o militar a obrigacao de cumprir determinado servico ou missao de guerra por covardia:

Pena - reclusao, de dois a oito anos.

Paragrafo unico. A pena e aumentada de metade, se do fato resulta dano a seguranca ou ao bem-estar das tropas ou a obrigacao e cumprida por outrem.

Art. 364 - Fugir o militar, ou incitar a fuga, em presenca do inimigo:

Pena - morte, grau maximo; reclusao, de doze anos, grau minimo.

Art. 365 - Render-se o comandante, sem ter esgotado os recursos extremos de acao militar; ou, em caso de rendimento:

I - deixar de destruir ou de inutilizar todo o material belico, ou parte dele, as fortificacoes, as instalacoes militares, os meios de comunicacao e de transporte, ou outros valores ou recursos que possam ser uteis ao inimigo;
II - deixar de fazer o que estiver ao seu alcance, a fim de que os objetos ou valores a que se refere o numero anterior nao caiam intatos em poder do inimigo.`,
    gravidade: "alta"
  },
  {
    icon: Globe,
    nome: "Tentativa Contra a Soberania",
    artigos: "Art. 355",
    descricaoBreve: "Praticar atos destinados a submeter o territorio nacional a soberania de pais estrangeiro.",
    textoLei: `Art. 355 - Tomar o nacional armas contra o Brasil ou Estado aliado, ou prestar servico nas forcas armadas de nacao em guerra contra o Brasil:

Pena - morte, grau maximo; reclusao, de vinte anos, grau minimo.

Favor ao inimigo
Art. 356 - Favorecer ou tentar favorecer o inimigo; prejudicar ou tentar prejudicar o bom exito das operacoes militares; comprometer ou tentar comprometer a eficiencia militar:

I - entregando ao inimigo ou abandonando ao seu alcance ou influencia, posicao, navio, aeronave ou engenho de guerra motorizado, provisoes ou outro elemento de acao militar;
II - cedendo ao inimigo ou abandonando ao seu alcance local, construcao, deposito ou estabelecimento, contendo aprovisionamento ou material belico;
III - interrompendo, entravando ou embaracando o servico telegrafico, radiotelelegrafico, telefonico, de televisao, de radar, ou de sinalizacao militar, ou produzindo informacao militar falsa:

Pena - morte, grau maximo; reclusao, de vinte anos, grau minimo.`,
    gravidade: "maxima"
  },
  {
    icon: Crosshair,
    nome: "Desercao",
    artigos: "Art. 187 a 194",
    descricaoBreve: "Ausentar-se o militar, sem licenca, da unidade em que serve, ou do lugar em que deve permanecer.",
    textoLei: `Art. 187 - Ausentar-se o militar, sem licenca, da unidade em que serve, ou do lugar em que deve permanecer, por mais de oito dias:

Pena - detencao, de seis meses a dois anos; se oficial, a pena e agravada.

Art. 188 - Na mesma pena incorre o militar que:
I - nao se apresenta no lugar designado, dentro de oito dias, findo o prazo de transito ou ferias;
II - deixa de se apresentar a autoridade competente, dentro do prazo de oito dias, contados daquele em que termina ou e cassada a licenca ou agregacao ou em que e excluido do corpo ou quadro;
III - tendo cumprido a pena, deixa de se apresentar, dentro do prazo de oito dias;
IV - consegue exclusao do servico ativo ou transferencia para a reserva ou reforma, criando ou simulando incapacidade.

Art. 190 - A desercao, ainda que inicial, sera punida com pena maxima em tempo de guerra.

Art. 191 - Desercao em presenca do inimigo:
Pena - morte, grau maximo; reclusao, de vinte anos, grau minimo.`,
    gravidade: "alta"
  },
  {
    icon: AlertOctagon,
    nome: "Insubordinacao",
    artigos: "Art. 163 a 166",
    descricaoBreve: "Resistir ou opor-se a ordem legal de superior, ou agredir superior em razao de sua funcao.",
    textoLei: `Art. 163 - Recusar obedecer a ordem do superior sobre assunto ou materia de servico, ou relativamente a dever imposto em lei, regulamento ou instrucao:

Pena - detencao, de um a dois anos, se o fato nao constitui crime mais grave.

Art. 164 - Opor-se as ordens da sentinela:
Pena - detencao, de seis meses a um ano.

Art. 165 - Reunirem-se dois ou mais militares ou assemelhados:
I - agindo contra ordem recebida de superior, ou negando-se a cumpri-la;
II - recusando obediencia a superior, quando estejam agindo sem ordem ou praticando violencia;
III - assentindo em recusa conjunta de obediencia, ou em resistencia ou violencia, em comum, contra superior;
IV - ocupando quartel, fortaleza, arsenal, fabrica ou estabelecimento militar, ou navio, aeronave ou engenho de guerra motorizado, ou utilizando-se de qualquer daqueles locais ou meios de transporte, para acao militar, ou prática de violência, em desacordo com ordem superior ou em detrimento da ordem ou da disciplina militar:

Pena - reclusao, de três a oito anos.`,
    gravidade: "alta"
  }
]

export function CrimesSection() {
  const [crimeExpandido, setCrimeExpandido] = useState<number | null>(null)

  return (
    <section id="crimes" className="py-20 bg-card border-y border-border">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-destructive/10 text-destructive px-4 py-2 rounded-full text-sm font-medium mb-4 border border-destructive/20">
            Crimes Graves
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Crimes que Causam Indignacao Moral
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            O CPM lista crimes que ferem os valores fundamentais da instituicao militar e da patria. 
            Estes crimes sao considerados de extrema gravidade e possuem penas severas.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {crimes.map((crime, index) => {
            const Icon = crime.icon
            const isExpanded = crimeExpandido === index

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-background border border-border rounded-xl overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 ${
                      crime.gravidade === "maxima" ? "bg-destructive/20" : "bg-destructive/10"
                    }`}>
                      <Icon className={`w-7 h-7 ${
                        crime.gravidade === "maxima" ? "text-destructive" : "text-destructive/80"
                      }`} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-mono text-muted-foreground">{crime.artigos}</span>
                        {crime.gravidade === "maxima" && (
                          <span className="text-xs bg-destructive/20 text-destructive px-2 py-0.5 rounded">
                            Gravidade Maxima
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-bold text-foreground">{crime.nome}</h3>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {crime.descricaoBreve}
                  </p>

                  <button
                    onClick={() => setCrimeExpandido(isExpanded ? null : index)}
                    className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium"
                  >
                    <span>{isExpanded ? "Ocultar texto da lei" : "Ver texto completo da lei"}</span>
                    <ChevronRight className={`w-4 h-4 transition-transform ${isExpanded ? "rotate-90" : ""}`} />
                  </button>
                </div>

                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="border-t border-border"
                  >
                    <div className="p-6 bg-muted/30">
                      <div className="font-mono text-sm text-muted-foreground whitespace-pre-line leading-relaxed">
                        {crime.textoLei}
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 bg-gradient-to-r from-destructive/5 via-background to-destructive/5 border border-border rounded-2xl p-8"
        >
          <h3 className="text-xl font-bold text-foreground mb-4 text-center">Observacao Importante</h3>
          <p className="text-muted-foreground leading-relaxed text-center max-w-3xl mx-auto">
            Os crimes listados acima sao considerados de extrema gravidade no ambito militar. A pena de morte, 
            prevista para alguns destes crimes, so e aplicavel em tempo de guerra, conforme disposicao 
            constitucional. Em tempo de paz, as penas maximas sao de reclusao. A violacao desses principios 
            constitui crime militar e sujeita o infrator as sancoes previstas no CPM.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
