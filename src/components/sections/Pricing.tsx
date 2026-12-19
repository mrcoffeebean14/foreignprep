"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Shield, Users, Wallet } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { useApp } from "@/components/providers/AppProvider";
import { cn, formatINR } from "@/lib/utils";
import { PLANS, PRICING_TRACKS, type PlanTrack } from "@/data/mockData";

const REASSURANCE = [
  { icon: Shield, label: "7-day refund" },
  { icon: Wallet, label: "No-cost EMI available" },
  { icon: Users, label: "Free batch switch" },
];

export function Pricing() {
  const { openPlan, openCounseling } = useApp();
  const [trackId, setTrackId] = useState<PlanTrack>("solo");
  const activeTrack =
    PRICING_TRACKS.find((track) => track.id === trackId) ?? PRICING_TRACKS[0];
  const plans = PLANS.filter((plan) => plan.track === trackId);

  return (
    <section id="pricing" className="radial-tint relative bg-white py-16 md:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Pricing"
            title={
              <>
                One fee, <span className="text-gradient-brand">no surprises</span> at
                checkout
              </>
            }
            subtitle="Learn 1-on-1 with a trainer, or pair up with a friend in Tandem and pay less per person. Every plan is already discounted."
          />
        </Reveal>

        <Reveal delay={0.08} className="mt-10 flex flex-col items-center gap-3">
          <div
            role="group"
            aria-label="Session type"
            className="inline-flex max-w-full flex-wrap justify-center gap-1 rounded-full bg-surface-sunken p-1"
          >
            {PRICING_TRACKS.map((track) => {
              const active = track.id === trackId;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setTrackId(track.id)}
                  aria-pressed={active}
                  className={cn(
                    "focus-ring relative rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                    active ? "text-ink" : "text-ink-500 hover:text-ink",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="billingPill"
                      className="absolute inset-0 rounded-full bg-white shadow-soft"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  ) : null}
                  <span className="relative z-10">{track.label}</span>
                </button>
              );
            })}
          </div>
          <p className="text-sm text-ink-400">{activeTrack.note}</p>
        </Reveal>

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <Reveal key={plan.id} delay={0.06 * index} className="h-full">
              <div
                className={cn(
                  "card-base relative flex h-full flex-col rounded-3xl border border-ink-300/20 bg-white transition duration-200 hover:-translate-y-1",
                  plan.popular
                    ? "p-6 shadow-glow ring-2 ring-brand-500 sm:p-8 lg:-mt-4"
                    : "p-6 shadow-card",
                )}
              >
                {plan.popular ? (
                  <Badge
                    tone="brand"
                    className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap shadow-soft"
                  >
                    Most popular
                  </Badge>
                ) : null}

                <p className="text-xs font-bold uppercase tracking-wide text-ink-400">
                  {activeTrack.label}
                </p>
                <h3 className="mt-1.5 text-2xl font-extrabold text-ink">
                  {plan.duration}
                </h3>

                <div className="mt-6 flex flex-wrap items-end gap-x-2 gap-y-1">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={plan.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.22 }}
                      className="text-4xl font-extrabold tracking-[-0.02em] text-ink"
                    >
                      {formatINR(plan.price)}
                    </motion.span>
                  </AnimatePresence>
                  {plan.perPerson ? (
                    <span className="pb-1 text-sm text-ink-400">/person</span>
                  ) : null}
                  <span className="pb-1 text-sm text-ink-300 line-through">
                    {formatINR(plan.original)}
                  </span>
                </div>
                <span className="mt-3 inline-flex w-fit rounded-full bg-accent-mint px-3 py-1 text-xs font-bold text-accent-green">
                  Save {formatINR(plan.original - plan.price)}
                  {plan.perPerson ? " per person" : ""}
                </span>

                <div className="mt-auto pt-8">
                  <Button
                    fullWidth
                    size="lg"
                    variant={plan.popular ? "primary" : "outline"}
                    onClick={() => openPlan(plan)}
                  >
                    Choose {plan.duration}
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-12">
          <div className="flex flex-col items-center gap-6 rounded-3xl border border-ink-300/20 bg-surface-muted px-6 py-8 text-center">
            <ul className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-8">
              {REASSURANCE.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-2 text-sm font-semibold text-ink"
                >
                  <item.icon className="h-5 w-5 text-brand-600" aria-hidden="true" />
                  {item.label}
                </li>
              ))}
            </ul>
            <p className="text-sm text-ink-500">
              Not sure which plan fits your timeline?{" "}
              <button
                type="button"
                onClick={openCounseling}
                className="focus-ring rounded-sm font-semibold text-brand-600 underline decoration-brand-200 decoration-2 underline-offset-4 hover:text-brand-700"
              >
                Book a free counselling call
              </button>{" "}
              and we will pick it with you.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
