"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, FileText, Target, Users } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { useApp } from "@/components/providers/AppProvider";
import { PLANS, PROGRAMS } from "@/data/mockData";
import type { Program } from "@/data/mockData";
import { formatINR } from "@/lib/utils";

const DURATION_PLANS = PLANS.filter((plan) => plan.track === "solo");

function Stat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-ink-400">
        {icon}
        {label}
      </span>
      <span className="text-sm font-bold text-ink">{value}</span>
    </div>
  );
}

function ProgramCard({ program }: { program: Program }) {
  const { openCurriculum, openPlan } = useApp();
  const [planId, setPlanId] = useState(DURATION_PLANS[0].id);
  const plan = DURATION_PLANS.find((p) => p.id === planId) ?? DURATION_PLANS[0];
  const selectId = `duration-${program.id}`;

  return (
    <div className="card-base flex flex-col p-6 transition hover:-translate-y-1 hover:shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Badge tone={program.tone}>{program.badge}</Badge>
        <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-700">
          {program.seatsLeft} seats left
        </span>
      </div>

      <p className="mt-5 text-xs font-bold uppercase tracking-wide text-ink-400">
        {program.exam}
      </p>
      <h3 className="mt-1.5 text-xl font-extrabold leading-snug text-ink">
        {program.title}
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed text-ink-500">
        {program.summary}
      </p>

      <div className="mt-5 grid grid-cols-3 gap-4 rounded-2xl bg-surface-sunken p-4">
        <Stat
          icon={<Target className="h-3.5 w-3.5" aria-hidden="true" />}
          label="Target"
          value={program.targetScore}
        />
        <Stat
          icon={<FileText className="h-3.5 w-3.5" aria-hidden="true" />}
          label="Mock tests"
          value={String(program.mockTests)}
        />
        <Stat
          icon={<Users className="h-3.5 w-3.5" aria-hidden="true" />}
          label="Live hours"
          value={`${program.liveHours}h`}
        />
      </div>

      <ul className="mt-5 flex flex-col gap-2.5">
        {program.deliverables.slice(0, 3).map((item) => (
          <li key={item} className="flex gap-2.5 text-sm text-ink-500">
            <Check
              className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto border-t border-ink-300/20 pt-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <label
              htmlFor={selectId}
              className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-ink-400"
            >
              Enroll for
            </label>
            <select
              id={selectId}
              value={planId}
              onChange={(e) => setPlanId(e.target.value)}
              className="focus-ring h-10 rounded-full border border-ink-300/30 bg-white px-4 text-sm font-semibold text-ink"
            >
              {DURATION_PLANS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.duration}
                </option>
              ))}
            </select>
          </div>
          <p className="flex items-baseline gap-2">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={plan.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="text-2xl font-extrabold text-ink"
              >
                {formatINR(plan.price)}
              </motion.span>
            </AnimatePresence>
            <span className="text-sm text-ink-300 line-through">
              {formatINR(plan.original)}
            </span>
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <Button variant="outline" size="sm" onClick={() => openCurriculum(program)}>
            View curriculum
          </Button>
          <Button
            size="sm"
            iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            onClick={() => openPlan(plan)}
          >
            Enroll
          </Button>
        </div>
      </div>
    </div>
  );
}

export function ProgramExplorer() {
  return (
    <section id="programs" className="bg-surface py-16 md:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Programs"
            title={
              <>
                Pick the exam.{" "}
                <span className="text-gradient-brand">We bring the plan.</span>
              </>
            }
            subtitle="Every program starts with a diagnostic and ends with timed simulations. Pick how long you want to enroll for and the price updates instantly."
          />
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROGRAMS.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
      </Container>
    </section>
  );
}
