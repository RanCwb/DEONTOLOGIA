"use client"

import { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle2, XCircle, Trophy, RotateCcw, ChevronRight, Award } from "lucide-react"

interface Question {
  id: number
  pergunta: string
  opcoes: string[]
  respostaCorreta: number
  explicacao: string
}

const perguntas: Question[] = [
  {
    id: 1,
    pergunta: "Qual e o principio fundamental estabelecido no Art. 1 do Codigo Penal Militar?",
    opcoes: [
      "Principio da presuncao de inocencia",
      "Principio da legalidade",
      "Principio da hierarquia",
      "Principio da disciplina"
    ],
    respostaCorreta: 1,
    explicacao: "O Art. 1 estabelece o principio da legalidade: 'Nao ha crime sem lei anterior que o defina, nem pena sem previa cominacao legal.'"
  },
  {
    id: 2,
    pergunta: "Qual a consequencia para oficiais considerados indignos ou incompativeis com o oficialato?",
    opcoes: [
      "Suspensao temporaria",
      "Advertencia formal",
      "Perda do posto e da patente",
      "Multa disciplinar"
    ],
    respostaCorreta: 2,
    explicacao: "O CPM condena a perda do posto e da patente os oficiais indignos e incompativeis com o oficialato."
  },
  {
    id: 3,
    pergunta: "Qual e o tempo minimo de pena privativa de liberdade que resulta na exclusao das pracas?",
    opcoes: [
      "Superior a 6 meses",
      "Superior a 1 ano",
      "Superior a 2 anos",
      "Superior a 5 anos"
    ],
    respostaCorreta: 2,
    explicacao: "O CPM preve a exclusao das pracas em razao de condenacao a pena privativa de liberdade por tempo superior a dois anos."
  },
  {
    id: 4,
    pergunta: "Segundo o Art. 5, quando se considera praticado o crime?",
    opcoes: [
      "No momento do resultado",
      "No momento da acao ou omissao",
      "No momento da descoberta",
      "No momento da denuncia"
    ],
    respostaCorreta: 1,
    explicacao: "Art. 5: 'Considera-se praticado o crime no momento da acao ou omissao, ainda que outro seja o do resultado.'"
  },
  {
    id: 5,
    pergunta: "Quais sao considerados extensao do territorio nacional para fins da lei penal militar?",
    opcoes: [
      "Apenas navios de guerra",
      "Apenas aeronaves militares",
      "Aeronaves e navios brasileiros sob comando militar",
      "Embaixadas brasileiras"
    ],
    respostaCorreta: 2,
    explicacao: "Art. 7, 1: Consideram-se como extensao do territorio nacional as aeronaves e os navios brasileiros, onde quer que se encontrem, sob comando militar."
  },
  {
    id: 6,
    pergunta: "Qual e a idade minima para imputabilidade penal no CPM?",
    opcoes: [
      "14 anos",
      "16 anos",
      "18 anos",
      "21 anos"
    ],
    respostaCorreta: 2,
    explicacao: "Art. 50: 'O menor de 18 anos e penalmente inimputavel, ficando sujeito as normas estabelecidas na legislacao especial.'"
  },
  {
    id: 7,
    pergunta: "Qual das alternativas NAO e considerada excludente de crime no CPM?",
    opcoes: [
      "Estado de necessidade",
      "Legitima defesa",
      "Cumprimento de ordem superior qualquer",
      "Estrito cumprimento do dever legal"
    ],
    respostaCorreta: 2,
    explicacao: "Art. 42 lista as excludentes: estado de necessidade, legitima defesa, estrito cumprimento do dever legal e exercicio regular de direito. A obediencia a ordem manifestamente ilegal nao exclui o crime."
  },
  {
    id: 8,
    pergunta: "O que caracteriza o crime de covardia?",
    opcoes: [
      "Desobedecer ordem de superior",
      "Ausentar-se sem licenca da unidade",
      "Subtrair-se ao cumprimento do dever militar em presenca do inimigo",
      "Revelar informacoes confidenciais"
    ],
    respostaCorreta: 2,
    explicacao: "A covardia e caracterizada quando o militar se subtrai, por covardia, ao cumprimento do dever militar em presenca do inimigo."
  },
  {
    id: 9,
    pergunta: "Segundo o Art. 9, quando um crime e considerado militar em tempo de paz?",
    opcoes: [
      "Apenas quando cometido em quartel",
      "Apenas quando cometido contra outro militar",
      "Quando praticado por militar em situacao de atividade, em diversas circunstancias previstas",
      "Apenas durante o servico"
    ],
    respostaCorreta: 2,
    explicacao: "O Art. 9 define varias situacoes em que crimes sao considerados militares, incluindo quando praticados por militar da ativa contra outro militar, em lugar sujeito a administracao militar, durante manobras, etc."
  },
  {
    id: 10,
    pergunta: "O que o CPM preserva diretamente, segundo a deontologia militar?",
    opcoes: [
      "O patrimonio das forcas armadas",
      "A honra e os valores profissionais",
      "As relacoes internacionais",
      "A economia nacional"
    ],
    respostaCorreta: 1,
    explicacao: "O CPM preserva diretamente a honra e os valores profissionais, prescrevendo sancoes severas para crimes contra a autoridade, disciplina e dever militar."
  }
]

export function QuizSection() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [quizFinished, setQuizFinished] = useState(false)
  const [answeredQuestions, setAnsweredQuestions] = useState<boolean[]>(new Array(perguntas.length).fill(false))

  const handleSelectAnswer = (index: number) => {
    if (showResult) return
    setSelectedAnswer(index)
  }

  const handleConfirmAnswer = () => {
    if (selectedAnswer === null) return
    
    setShowResult(true)
    const newAnswered = [...answeredQuestions]
    newAnswered[currentQuestion] = true
    setAnsweredQuestions(newAnswered)
    
    if (selectedAnswer === perguntas[currentQuestion].respostaCorreta) {
      setScore(prev => prev + 1)
    }
  }

  const handleNextQuestion = () => {
    if (currentQuestion < perguntas.length - 1) {
      setCurrentQuestion(prev => prev + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    } else {
      setQuizFinished(true)
    }
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setScore(0)
    setQuizFinished(false)
    setAnsweredQuestions(new Array(perguntas.length).fill(false))
  }

  const question = perguntas[currentQuestion]
  const progress = ((currentQuestion + (showResult ? 1 : 0)) / perguntas.length) * 100

  if (quizFinished) {
    return (
      <section id="quiz" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto text-center"
          >
            <div className="bg-card border border-border rounded-2xl p-8 md:p-12">
              <Image
                src="/images/quiz-trophy.png"
                alt="Certificado"
                width={200}
                height={200}
                className="w-40 h-40 mx-auto mb-6 rounded-xl"
              />
              
              <h2 className="text-3xl font-bold text-foreground mb-4">Quiz Concluido!</h2>
              
              <div className="flex items-center justify-center gap-2 mb-6">
                <Trophy className={`w-8 h-8 ${score >= 7 ? 'text-primary' : score >= 5 ? 'text-accent' : 'text-muted-foreground'}`} />
                <span className="text-5xl font-bold text-foreground">{score}</span>
                <span className="text-2xl text-muted-foreground">/ {perguntas.length}</span>
              </div>

              <p className="text-lg text-muted-foreground mb-8">
                {score >= 8 
                  ? "Excelente! Voce domina o Codigo Penal Militar!" 
                  : score >= 6 
                  ? "Muito bom! Voce tem um bom conhecimento do CPM." 
                  : score >= 4 
                  ? "Bom trabalho! Continue estudando para melhorar." 
                  : "Continue estudando o CPM para aprimorar seus conhecimentos."}
              </p>

              <button
                onClick={resetQuiz}
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors"
              >
                <RotateCcw className="w-5 h-5" />
                Fazer Novamente
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section id="quiz" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4 border border-primary/20">
            <Award className="w-4 h-4" />
            Quiz Interativo
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Teste Seus Conhecimentos
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Responda as 10 perguntas sobre o Codigo Penal Militar e verifique seu conhecimento.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {/* Progress bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-muted-foreground">
                Pergunta {currentQuestion + 1} de {perguntas.length}
              </span>
              <span className="text-sm font-medium text-primary">
                Pontuacao: {score}
              </span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-primary rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {/* Question card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-card border border-border rounded-2xl p-6 md:p-8"
            >
              <h3 className="text-xl md:text-2xl font-bold text-foreground mb-6 text-balance">
                {question.pergunta}
              </h3>

              <div className="space-y-3">
                {question.opcoes.map((opcao, index) => {
                  const isSelected = selectedAnswer === index
                  const isCorrect = index === question.respostaCorreta
                  const showCorrect = showResult && isCorrect
                  const showWrong = showResult && isSelected && !isCorrect

                  return (
                    <button
                      key={index}
                      onClick={() => handleSelectAnswer(index)}
                      disabled={showResult}
                      className={`w-full p-4 rounded-xl text-left transition-all duration-200 flex items-center gap-3
                        ${!showResult && isSelected 
                          ? 'bg-primary/10 border-2 border-primary' 
                          : !showResult 
                          ? 'bg-muted/50 border-2 border-transparent hover:bg-muted hover:border-border' 
                          : ''}
                        ${showCorrect ? 'bg-green-500/10 border-2 border-green-500' : ''}
                        ${showWrong ? 'bg-destructive/10 border-2 border-destructive' : ''}
                        ${showResult && !isSelected && !isCorrect ? 'opacity-50' : ''}
                      `}
                    >
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0
                        ${!showResult && isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}
                        ${showCorrect ? 'bg-green-500 text-white' : ''}
                        ${showWrong ? 'bg-destructive text-white' : ''}
                      `}>
                        {showCorrect ? <CheckCircle2 className="w-5 h-5" /> : showWrong ? <XCircle className="w-5 h-5" /> : String.fromCharCode(65 + index)}
                      </span>
                      <span className="text-foreground">{opcao}</span>
                    </button>
                  )
                })}
              </div>

              {/* Explanation */}
              <AnimatePresence>
                {showResult && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-6 p-4 bg-muted/50 rounded-xl border border-border"
                  >
                    <p className="text-sm text-muted-foreground">
                      <span className="font-semibold text-foreground">Explicacao: </span>
                      {question.explicacao}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Actions */}
              <div className="mt-6 flex justify-end gap-3">
                {!showResult ? (
                  <button
                    onClick={handleConfirmAnswer}
                    disabled={selectedAnswer === null}
                    className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Confirmar Resposta
                  </button>
                ) : (
                  <button
                    onClick={handleNextQuestion}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors"
                  >
                    {currentQuestion < perguntas.length - 1 ? "Proxima Pergunta" : "Ver Resultado"}
                    <ChevronRight className="w-5 h-5" />
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Question indicators */}
          <div className="mt-6 flex justify-center gap-2 flex-wrap">
            {perguntas.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full transition-colors
                  ${index === currentQuestion ? 'bg-primary' : ''}
                  ${answeredQuestions[index] ? 'bg-primary/50' : 'bg-muted'}
                `}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
