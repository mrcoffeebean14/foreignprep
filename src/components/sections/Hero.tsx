"use client";

import { Play, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { useApp } from "@/components/providers/AppProvider";

export function Hero() {
  const { openCounseling, openQuiz } = useApp();

  return (
    <section
      className="radial-tint relative overflow-hidden pb-16 pt-12 md:pb-24 md:pt-20"
      aria-labelledby="hero-title"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Reveal delay={0}>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink-700 ring-1 ring-brand-200">
              <Sparkles className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
              AI-scored practice · 5,000+ students trained
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1
              id="hero-title"
              className="mt-6 text-4xl font-extrabold leading-[1.05] text-ink sm:text-5xl lg:text-6xl"
            >
              Train for the test.{" "}
              <span className="text-gradient-brand">Then land the admit.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-500">
              Live classes with band 8+ trainers, adaptive full-length mocks that
              follow your weak sections, and AI feedback on every writing and
              speaking attempt — then an admissions desk that stays with you from
              your shortlist through to the visa interview.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
              <Button size="lg" onClick={openCounseling}>
                Book a free counseling call
              </Button>
              <Button
                size="lg"
                variant="outline"
                iconLeft={<Play className="h-4 w-4" aria-hidden="true" />}
                onClick={openQuiz}
              >
                Try the 3-question diagnostic
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
