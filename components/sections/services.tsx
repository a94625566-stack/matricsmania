"use client";

import Reveal, { StaggerGroup, StaggerItem } from "../ui/reveal";
import {
  Gauge,
  PenTool,
  Mail,
  Code2,
  LineChart,
  Palette,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    n: "01",
    icon: Gauge,
    title: "Conversion Rate Optimization",
    desc: "An intelligent system for data-driven teams to measure, manage and amplify performance across every funnel stage.",
  },
  {
    n: "02",
    icon: PenTool,
    title: "Content & Creative",
    desc: "Scroll-stopping copy, video and design engineered to capture attention and move people to action.",
  },
  {
    n: "03",
    icon: Mail,
    title: "Email & Automation",
    desc: "Lifecycle flows and CRM automation that nurture leads on autopilot while you sleep.",
  },
  {
    n: "04",
    icon: Code2,
    title: "Web Design & Development",
    desc: "Lightning-fast, conversion-first websites and landing pages built to turn visitors into revenue.",
  },
  {
    n: "05",
    icon: LineChart,
    title: "Analytics & Reporting",
    desc: "Crystal-clear dashboards that connect every click to revenue so you always know what's working.",
  },
  {
    n: "06",
    icon: Palette,
    title: "Brand Strategy",
    desc: "Positioning, messaging and identity that make your brand impossible to ignore in a crowded market.",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <span className="section-eyebrow">What we provide</span>
            <h2 className="heading-lg text-balance text-white">
              A Full Arsenal Of{" "}
              <span className="gradient-text-blue">Growth Services</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-lg text-white/55">
              We help ambitious brands build the operating system for
              data-driven growth — finding and pulling every performance lever
              that matters.
            </p>
          </Reveal>
        </div>

        <StaggerGroup
          stagger={0.07}
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((s) => (
            <StaggerItem key={s.n}>
              <a
                href="#contact"
                className="card-sheen group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/8 bg-gradient-to-br from-white/[0.05] to-transparent p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-electric-400/30"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-electric-500/12 text-electric-300 ring-1 ring-inset ring-electric-400/20 transition-all duration-300 group-hover:bg-electric-500 group-hover:text-white">
                    <s.icon className="h-6 w-6" />
                  </div>
                  <span className="font-display text-2xl font-bold text-white/10 transition-colors duration-300 group-hover:text-electric-400/40">
                    {s.n}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-white/50">
                  {s.desc}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-300">
                  More information
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <div className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-electric-600/15 blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </a>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
