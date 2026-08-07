"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Play,
  Star,
  TrendingUp,
  Target,
  Users,
} from "lucide-react";

const avatars = [
  "https://i.pravatar.cc/120?img=12",
  "https://i.pravatar.cc/120?img=32",
  "https://i.pravatar.cc/120?img=47",
  "https://i.pravatar.cc/120?img=68",
];

function Background() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* grid */}
      <div className="absolute inset-0 bg-grid-faint bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]" />
      {/* blobs */}
      <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-navy-700/40 blur-[140px]" />
      <div className="absolute top-20 -left-32 h-[380px] w-[380px] rounded-full bg-electric-600/25 blur-[120px] animate-float-slow" />
      <div className="absolute top-40 -right-20 h-[420px] w-[420px] rounded-full bg-navy-600/30 blur-[130px] animate-float-slower" />
      {/* top fade */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink-950 to-transparent" />
    </div>
  );
}

function DashboardMock() {
  const bars = [42, 58, 49, 70, 64, 88, 78, 96];
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-4xl"
      style={{ perspective: 1200 }}
    >
      <div className="glass-strong overflow-hidden rounded-[28px] p-5 shadow-glow-lg sm:p-7">
        {/* window bar */}
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-red-400/70" />
            <span className="h-3 w-3 rounded-full bg-amber-300/70" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/70" />
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-white/50 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-electric-400" />
            matricks.agency/dashboard
          </div>
          <div className="text-[11px] font-medium text-white/40">Live</div>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {/* chart */}
          <div className="lg:col-span-2 rounded-2xl border border-white/8 bg-gradient-to-br from-white/[0.04] to-transparent p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-white/50">Campaign Performance</p>
                <p className="font-display text-2xl font-bold text-white">
                  $1.24M
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/15 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                <TrendingUp className="h-3.5 w-3.5" /> +38.2%
              </span>
            </div>
            <div className="flex h-36 items-end gap-2.5">
              {bars.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{
                    duration: 0.9,
                    delay: 0.8 + i * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex-1 rounded-t-md bg-gradient-to-t from-navy-700 to-electric-500"
                />
              ))}
            </div>
          </div>

          {/* side stats */}
          <div className="grid gap-4">
            <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-5">
              <div className="mb-3 grid h-9 w-9 place-items-center rounded-lg bg-electric-500/15 text-electric-300">
                <Target className="h-5 w-5" />
              </div>
              <p className="text-xs text-white/50">Conversion Rate</p>
              <p className="font-display text-2xl font-bold text-white">7.8%</p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "78%" }}
                  transition={{ duration: 1.2, delay: 1 }}
                  className="h-full rounded-full bg-gradient-to-r from-electric-400 to-electric-600"
                />
              </div>
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-5">
              <div className="mb-3 grid h-9 w-9 place-items-center rounded-lg bg-electric-500/15 text-electric-300">
                <Users className="h-5 w-5" />
              </div>
              <p className="text-xs text-white/50">Monthly Reach</p>
              <p className="font-display text-2xl font-bold text-white">
                2.4M+
              </p>
              <div className="mt-2 flex gap-1">
                {[...Array(7)].map((_, i) => (
                  <div
                    key={i}
                    className="h-1.5 flex-1 rounded-full bg-electric-500/40"
                    style={{ opacity: 1 - i * 0.11 }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* floating cards */}
      <motion.div
        initial={{ opacity: 0, x: -30, y: 20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="absolute -left-4 bottom-16 hidden animate-float-slow rounded-2xl glass-strong px-4 py-3 shadow-glow sm:block"
      >
        <div className="flex items-center gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-400/15 text-emerald-300">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[11px] text-white/50">ROI</p>
            <p className="font-display text-base font-bold text-white">+312%</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30, y: -10 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="absolute -right-2 top-10 hidden animate-float-slower rounded-2xl glass-strong px-4 py-3 shadow-glow sm:block"
      >
        <div className="flex items-center gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-electric-500/15 text-electric-300">
            <Star className="h-5 w-5 fill-electric-300" />
          </div>
          <div>
            <p className="text-[11px] text-white/50">Client Rating</p>
            <p className="font-display text-base font-bold text-white">4.9 / 5</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-36 pb-20 sm:pt-44 lg:pt-48 lg:pb-28"
    >
      <Background />

      <div className="container-x relative">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <span className="chip">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-electric-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-electric-400" />
              </span>
              #1 Digital Marketing Agency of 2026
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="heading-xl mt-6 text-balance text-white"
          >
            We Turn Clicks Into{" "}
            <span className="relative inline-block">
              <span className="gradient-text-blue">Customers</span>
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 300 12"
                fill="none"
              >
                <motion.path
                  d="M2 9C60 3 120 3 298 9"
                  stroke="url(#u)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.9 }}
                />
                <defs>
                  <linearGradient id="u" x1="0" y1="0" x2="300" y2="0">
                    <stop stopColor="#5c90ff" />
                    <stop offset="1" stopColor="#2c61e6" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-white/60 sm:text-xl"
          >
            We help ambitious brands find their performance levers — blending
            data-driven strategy, bold creative and relentless optimization to
            build marketing that compounds.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a href="#contact" className="btn-primary w-full sm:w-auto">
              Get started now
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href="#impact" className="btn-ghost w-full sm:w-auto">
              <Play className="h-4 w-4 fill-current" />
              See our results
            </a>
          </motion.div>

          {/* social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6"
          >
            <div className="flex items-center -space-x-3">
              {avatars.map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={i}
                  src={src}
                  alt="client"
                  className="h-10 w-10 rounded-full border-2 border-ink-900 object-cover"
                />
              ))}
              <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink-900 bg-electric-600 text-[11px] font-bold text-white">
                200+
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-amber-300 text-amber-300"
                  />
                ))}
              </div>
              <span className="text-white/60">
                <span className="font-semibold text-white">4.9/5</span> from 200+
                happy clients
              </span>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 lg:mt-20">
          <DashboardMock />
        </div>
      </div>
    </section>
  );
}
