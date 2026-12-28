import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { ProductShowcase } from "@/components/landing/Showcase";
import { Playground } from "@/components/landing/Playground";
import { Section } from "@/components/landing/shared";
import { Navbar } from "@/components/landing/Navbar";
import { Hero, TrustSection } from "@/components/landing/Hero";
import {
  Features,
  HowItWorks,
  ProblemSolution,
  SecuritySection,
  UseCases,
} from "@/components/landing/Sections";
import { FAQ, FinalCTA, Footer } from "@/components/landing/Closing";

export default function Home() {
  useEffect(() => {
    document.title = "AskRow | Ask your database in plain English";
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main>
          <Hero />
          <TrustSection />
          <ProductShowcase />
          <ProblemSolution />
          <HowItWorks />
          <Features />
          <Section id="demo" title="See what happens when you simply ask.">
            <Playground />
          </Section>
          <UseCases />
          <SecuritySection />
          <FAQ />
          <FinalCTA />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
