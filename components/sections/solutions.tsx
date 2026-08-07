"use client";

import {
  StaggerGroup,
  StaggerItem,
} from "../ui/reveal";
import Reveal from "../ui/reveal";
import {
  Users2,
  FlaskConical,
  TrendingUp,
  GitBranch,
  ArrowRight,
  Check,
  Radar,
} from "lucide-react";

const items = [
  {
    icon: Users2,
    title: "Audience Targeting",
    desc: "Precision segments built from first-party data so your message reaches the people most likely to convert.",
  },
  {
    icon: FlaskConical,
    title: "Creative Testing",
    desc: "Rapid experimentation frameworks that find winning creative faster and kill losers before they cost you.",
  },
  {
    icon: TrendingUp,
    title: "Budget Scaling",
    desc: "Scale ad spend confidently with bid and budget automation that protects ROAS as volume grows.",
  },
  {
    icon: GitBranch,
    title: "Cross-Channel Attribution",
    desc: "Unified attribution that connects every touchpoint to revenue, so you know exactly what's working.",
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className="relative py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-navy-950/40 to-transparent" />
      <div className="container-x relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">How we win</span>
          <h2 className="heading-lg text-balance text-white">
            Turning Clicks Into{" "}
            <span className="gradient-text-blue">Lasting Customers</span>
          </h2>
          <p className="mt-4 text-lg text-white/55">
            From first impression to loyal advocate — one unified growth system
            engineered for compounding returns.
          </p>
        </Reveal>

        <StaggerGroup
          stagger={0.08}
          className="mt-12 grid gap-5 lg:grid-cols-4 lg:grid-rows-2"
        >
          {/* Featured bento card */}
          <StaggerItem className="lg:col-span-2 lg:row-span-2">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[28px] border border-electric-400/20 bg-gradient-to-br from-navy-800 via-navy-900 to-ink-950 p-8 shadow-glow lg:p-10">
              <div className="pointer-events-none absolute inset-0 bg-grid-faint bg-[size:44px_44px] opacity-30 [mask-image:radial-gradient(ellipse_70%_70%_at_30%_20%,black,transparent)]" />
              <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-electric-500/25 blur-[80px]" />

              <div className="relative">
                <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-electric-500/15 text-electric-300 ring-1 ring-inset ring-electric-400/25">
                  <Radar className="h-7 w-7" />
                </div>
                <h3 className="font-display text-3xl font-extrabold leading-tight text-white">
                  Performance Marketing Engine
                </h3>
                <p className="mt-3 text-white/60">
                  A single, transparent system that orchestrates every channel,
                  creative and dollar toward one goal: profitable, scalable
                  growth.
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    "Unified dashboard across every channel",
                    "Real-time budget reallocation",
                    "Creative + audience in one loop",
                  ].map((t) => (
                    <li
                      key={t}
                      className="flex items-center gap-3 text-sm text-white/80"
                    >
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-electric-500 text-white">
                        <Check className="h-3 w-3" />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <a href="#contact" className="btn-primary mt-8 self-start">
                Get started now
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </StaggerItem>

          {/* Supporting cards */}
          {items.map((s) => (
            <StaggerItem key={s.title}>
              <div className="card-sheen group flex h-full flex-col rounded-3xl border border-white/8 bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-electric-400/30">
                <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-navy-700/40 text-electric-300 ring-1 ring-inset ring-white/10 transition-colors duration-300 group-hover:bg-electric-500 group-hover:text-white">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-white">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-white/50">
                  {s.desc}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-300">
                  Get started now
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
