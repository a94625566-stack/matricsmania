"use client";

import Counter from "../ui/counter";
import Reveal, { StaggerGroup, StaggerItem } from "../ui/reveal";
import { Rocket, Timer, TrendingUp, Award } from "lucide-react";

const stats = [
  {
    icon: Rocket,
    value: 850,
    suffix: "+",
    label: "Successful campaigns",
    desc: "Launched across every major channel",
  },
  {
    icon: Timer,
    value: 62,
    suffix: "%",
    label: "Faster launch time",
    desc: "From brief to live in record time",
  },
  {
    icon: TrendingUp,
    value: 312,
    suffix: "%",
    label: "Average ROI increase",
    desc: "Measured across our client portfolio",
  },
];

const secondary = [
  { icon: Award, value: 2.4, prefix: "$", suffix: "M", label: "Revenue generated", decimals: 1 },
  { icon: Rocket, value: 100, suffix: "%", label: "Performance focused", decimals: 0 },
  { icon: Timer, value: 12, suffix: "+", label: "Years of expertise", decimals: 0 },
];

export default function Impact() {
  return (
    <section id="impact" className="relative py-24 lg:py-32">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">The results</span>
          <h2 className="heading-lg text-balance text-white">
            Measurable Impact That{" "}
            <span className="gradient-text-blue">Speaks Louder</span> Than Words
          </h2>
          <p className="mt-4 text-lg text-white/55">
            We don&apos;t just run campaigns — we engineer growth you can see in
            your numbers.
          </p>
        </Reveal>

        {/* main stats */}
        <StaggerGroup className="mt-14 grid gap-5 md:grid-cols-3">
          {stats.map((s) => (
            <StaggerItem key={s.label}>
              <div className="group card-sheen relative h-full overflow-hidden rounded-3xl border border-white/8 bg-gradient-to-br from-white/[0.05] to-transparent p-8 transition-transform duration-300 hover:-translate-y-1">
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-electric-500/12 text-electric-300 ring-1 ring-inset ring-electric-400/20">
                  <s.icon className="h-6 w-6" />
                </div>
                <div className="font-display text-5xl font-extrabold text-white">
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <p className="mt-2 text-base font-semibold text-white">
                  {s.label}
                </p>
                <p className="mt-1 text-sm text-white/45">{s.desc}</p>
                <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-electric-600/20 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* secondary strip */}
        <Reveal delay={0.15}>
          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            {secondary.map((s) => (
              <div
                key={s.label}
                className="flex items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.02] p-5"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-navy-700/40 text-electric-300 ring-1 ring-inset ring-white/10">
                  <s.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display text-2xl font-bold text-white">
                    <Counter
                      to={s.value}
                      prefix={s.prefix}
                      suffix={s.suffix}
                      decimals={s.decimals}
                    />
                  </div>
                  <p className="text-sm text-white/45">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
