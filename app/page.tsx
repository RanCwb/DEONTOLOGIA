import { HeroSection } from "@/components/hero-section"
import { IntroducaoSection } from "@/components/introducao-section"
import { DestaquesSection } from "@/components/destaques-section"
import { ArtigosSection } from "@/components/artigos-section"
import { CrimesSection } from "@/components/crimes-section"
import { QuizSection } from "@/components/quiz-section"
import { FooterSection } from "@/components/footer-section"

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <HeroSection />
      <IntroducaoSection />
      <DestaquesSection />
      <ArtigosSection />
      <CrimesSection />
      <QuizSection />
      <FooterSection />
    </main>
  )
}
