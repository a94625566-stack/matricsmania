"use client";

import Reveal from "../ui/reveal";
import { ShieldCheck, ArrowRight } from "lucide-react";

export default function CtaBanner() {
  return (
    <section className="relative py-12 lg:py-16">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-electric-400/20 bg-gradient-to-br from-navy-800 via-navy-900 to-ink-950 px-7 py-12 shadow-glow sm:px-12 lg:py-16">
            {/* decorative */}
            <div className="pointer-events-none absolute inset-0 bg-grid-faint bg-[size:48px_48px] opacity-40 [mask-image:radial-gradient(ellipse_60%_80%_at_80%_50%,black,transparent)]" />
            <div className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 rounded-full bg-electric-500/30 blur-[90px]" />
            <div className="pointer-events-none absolute -bottom-16 left-1/4 h-64 w-64 rounded-full bg-navy-600/40 blur-[90px]" />

            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-electric-400/30 bg-electric-500/10 px-4 py-1.5 text-xs font-semibold text-electric-200">
                  <ShieldCheck className="h-4 w-4" />
                  Where Strategy Meets Execution
                </span>
                <h3 className="mt-5 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
                  Strategy Meets{" "}
                  <span className="gradient-text-blue">
                    Spectacular Results
                  </span>
                </h3>
                <p className="mt-4 text-lg text-white/65">
                  Built for transparency, reliability and measurable growth —
                  for ambitious brands everywhere.
                </p>
              </div>
              <a href="#contact" className="btn-primary shrink-0 text-base">
                Get Started
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
