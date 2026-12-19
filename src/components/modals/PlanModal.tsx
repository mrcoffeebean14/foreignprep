"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, Shield } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal, ModalHeader } from "@/components/ui/Modal";
import type { Plan } from "@/data/mockData";
import { formatINR } from "@/lib/utils";

export function PlanModal({
  open,
  plan,
  onClose,
  onConfirm,
}: {
  open: boolean;
  plan: Plan | null;
  onClose: () => void;
  onConfirm: (plan: Plan) => void;
}) {
  const [submitting, setSubmitting] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
    if (!open) return;
    setSubmitting(false);
  }, [open]);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const price = plan ? plan.price : 0;
  const gst = Math.round(price * 0.18);

  const handleConfirm = () => {
    if (!plan || submitting) return;
    setSubmitting(true);
    timer.current = setTimeout(() => {
      setSubmitting(false);
      onConfirm(plan);
    }, 800);
  };

  return (
    <Modal open={open} onClose={onClose} size="md" label="Confirm your plan">
      {plan ? (
        <div className="flex max-h-[88vh] flex-col">
          <ModalHeader
            title="Confirm your plan"
            subtitle="Review what is included before you continue."
          />

          <div className="overflow-y-auto p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <h4 className="text-lg font-extrabold text-ink">{plan.name}</h4>
              {plan.popular ? <Badge tone="brand">Most popular</Badge> : null}
            </div>

            <div className="mt-5 rounded-2xl border border-ink-300/20 bg-surface-muted p-5">
              <div className="flex flex-wrap items-end gap-2">
                <span className="text-3xl font-extrabold text-ink sm:text-4xl">
                  {formatINR(price)}
                </span>
                {plan.perPerson ? (
                  <span className="pb-1 text-sm font-semibold text-ink-400">/person</span>
                ) : null}
                <span className="pb-1 text-sm text-ink-300 line-through">
                  {formatINR(plan.original)}
                </span>
                <Badge tone="green" className="mb-1">
                  Save {formatINR(plan.original - price)}
                </Badge>
              </div>
              <p className="mt-1 text-xs text-ink-400">
                {plan.duration} of {plan.perPerson ? "Tandem sessions (group of 2)" : "1-on-1 sessions"}
              </p>
            </div>

            <dl className="mt-6 space-y-2 rounded-2xl bg-surface-sunken p-5 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-ink-500">Subtotal</dt>
                <dd className="font-semibold text-ink">{formatINR(price)}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-ink-500">GST (18%)</dt>
                <dd className="font-semibold text-ink">{formatINR(gst)}</dd>
              </div>
              <div className="flex items-center justify-between border-t border-ink-300/20 pt-2">
                <dt className="font-bold text-ink">Total payable</dt>
                <dd className="text-base font-extrabold text-ink">
                  {formatINR(price + gst)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="border-t border-ink-300/20 bg-white p-4 sm:px-8 sm:py-5">
            <Button
              size="lg"
              fullWidth
              onClick={handleConfirm}
              disabled={submitting}
              iconLeft={
                submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : undefined
              }
            >
              {submitting ? "Confirming" : "Confirm and continue"}
            </Button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-ink-400">
              <Shield className="h-3.5 w-3.5" />
              Full refund within 7 days of enrolment, up to two live classes attended.
            </p>
            <Button variant="ghost" fullWidth className="mt-2" onClick={onClose}>
              Keep comparing
            </Button>
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
