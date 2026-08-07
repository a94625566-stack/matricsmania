"use client";

import Reveal, { StaggerGroup, StaggerItem } from "../ui/reveal";
import { Search, Share2, Megaphone, ArrowRight, Sparkles } from "lucide-react";

const features = [
  {
    icon: Search,
    title: "Search Engine Optimization",
    desc: "Climb to the top of Google with technical, on-page and content SEO engineered to convert.",
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    desc: "Build a magnetic presence across every platform with scroll-stopping creative.",
  },
  {
    icon: Megaphone,
    title: "Paid Advertising",
    desc: "High-intent Google & Meta ad campaigns that scale profitably, not just spend.",
  },
];

export default function Features() {
  return (
    <section className="relative py-24 lg:py-32">
      {/* glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-navy-700/25 blur-[150px]" />
      <div className="container-x relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* visual */}
          <Reveal className="order-2 lg:order-1">
            <div className="relative">
              <div className="relative overflow-hidden rounded-[28px] border border-white/10 shadow-glow-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop"
                  alt="Analytics dashboard"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/30 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="glass-strong rounded-2xl p-5">
                    <p className="text-xs text-white/50">Organic Traffic Growth</p>
                    <p className="font-display text-3xl font-bold text-white">
                      +428%
                    </p>
                    <div className="mt-3 flex items-end gap-1.5">
                      {[30, 45, 38, 60, 72, 85, 100].map((h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-sm bg-gradient-to-t from-navy-700 to-electric-400"
                          style={{ height: `${h * 0.5}px` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              {/* floating badge */}
              <div className="absolute -right-3 -top-3 hidden animate-float-slow rounded-2xl glass-strong px-4 py-3 shadow-glow sm:block">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-electric-300" />
                  <span className="text-sm font-semibold text-white">
                    AI-Powered
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* content */}
          <div className="order-1 lg:order-2">
            <Reveal>
              <span className="section-eyebrow">Our capabilities</span>
              <h2 className="heading-lg text-balance text-white">
                Everything You Need To{" "}
                <span className="gradient-text-blue">Dominate Online</span>
              </h2>
              <p className="mt-4 text-lg text-white/55">
                A full stack of marketing services designed to work together —
                so every channel amplifies the next.
              </p>
            </Reveal>

            <StaggerGroup className="mt-8 space-y-4">
              {features.map((f) => (
                <StaggerItem key={f.title}>
                  <div className="card-sheen group flex items-start gap-4 rounded-2xl border border-white/8 bg-white/[0.03] p-5 transition-all duration-300 hover:border-electric-400/30 hover:bg-white/[0.05]">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-electric-500/20 to-navy-700/40 text-electric-300 ring-1 ring-inset ring-electric-400/20 transition-transform duration-300 group-hover:scale-110">
                      <f.icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-white">{f.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-white/50">
                        {f.desc}
                      </p>
                    </div>
                    <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-electric-400/0 transition-all duration-300 group-hover:translate-x-1 group-hover:text-electric-400" />
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
