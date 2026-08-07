"use client";

import Reveal from "../ui/reveal";
import { Headset, Clock, RefreshCw, ArrowRight, CheckCircle2 } from "lucide-react";

const bullets = [
  {
    icon: Headset,
    title: "A dedicated team, not a ticket queue",
    desc: "You get a strategist, creative lead and media buyer who know your brand inside out.",
  },
  {
    icon: Clock,
    title: "Lightning-fast response, on every channel",
    desc: "Clear communication and quick assistance across email, Slack, WhatsApp and calls.",
  },
  {
    icon: RefreshCw,
    title: "Continuous optimization & reviews",
    desc: "Weekly insights and monthly strategy sessions that keep compounding your results.",
  },
];

const team = [
  { name: "Aarav Mehta", role: "Lead Strategist", img: "https://i.pravatar.cc/120?img=11" },
  { name: "Sofia Rao", role: "Creative Director", img: "https://i.pravatar.cc/120?img=45" },
  { name: "Daniel Cole", role: "Head of Paid Media", img: "https://i.pravatar.cc/120?img=15" },
  { name: "Mia Chen", role: "SEO Lead", img: "https://i.pravatar.cc/120?img=31" },
];

export default function Support() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* content */}
          <div>
            <Reveal>
              <span className="section-eyebrow">Always in your corner</span>
              <h2 className="heading-lg text-balance text-white">
                A Dedicated Team{" "}
                <span className="gradient-text-blue">Available Everywhere</span>
              </h2>
              <p className="mt-4 text-lg text-white/55">
                Dedicated experts available around the clock for clear
                communication, quick assistance and outstanding results —
                wherever you are.
              </p>
            </Reveal>

            <div className="mt-8 space-y-4">
              {bullets.map((b, i) => (
                <Reveal key={b.title} delay={i * 0.1}>
                  <div className="flex items-start gap-4">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-electric-500/12 text-electric-300 ring-1 ring-inset ring-electric-400/20">
                      <b.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="flex items-center gap-2 text-base font-bold text-white">
                        {b.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-white/50">{b.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <a href="#contact" className="btn-primary mt-9">
                Get Started Now
                <ArrowRight className="h-4 w-4" />
              </a>
            </Reveal>
          </div>

          {/* team card */}
          <Reveal delay={0.15}>
            <div className="relative">
              <div className="glass-strong rounded-[28px] p-7 shadow-glow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-white/50">Your dedicated team</p>
                    <p className="font-display text-xl font-bold text-white">
                      Online now
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    Available 24/7
                  </span>
                </div>

                <div className="mt-6 space-y-3">
                  {team.map((m) => (
                    <div
                      key={m.name}
                      className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.03] p-3 transition-colors hover:bg-white/[0.05]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={m.img}
                        alt={m.name}
                        className="h-11 w-11 rounded-xl object-cover"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-white">
                          {m.name}
                        </p>
                        <p className="text-xs text-white/45">{m.role}</p>
                      </div>
                      <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    </div>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                    <p className="font-display text-2xl font-bold text-white">
                      &lt; 2h
                    </p>
                    <p className="text-xs text-white/45">Avg. response time</p>
                  </div>
                  <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                    <p className="font-display text-2xl font-bold text-white">
                      98%
                    </p>
                    <p className="text-xs text-white/45">Client retention</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
