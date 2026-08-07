"use client";

import Reveal from "../ui/reveal";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CtaFinal() {
  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-gradient-to-b from-navy-900 to-ink-950 px-6 py-16 text-center shadow-glow-lg sm:px-12 lg:py-24">
            {/* glows + grid */}
            <div className="pointer-events-none absolute inset-0 bg-grid-faint bg-[size:56px_56px] opacity-30 [mask-image:radial-gradient(ellipse_60%_70%_at_50%_40%,black,transparent)]" />
            <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[640px] -translate-x-1/2 rounded-full bg-electric-500/25 blur-[120px]" />
            <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-navy-600/40 blur-[100px]" />

            <div className="relative mx-auto max-w-3xl">
              <span className="chip mx-auto">
                <Sparkles className="h-4 w-4" />
                Let&apos;s build your growth engine
              </span>
              <h2 className="heading-lg mt-6 text-balance text-white">
                Ready To Turn Your Marketing Into A{" "}
                <span className="gradient-text-blue">Growth Machine?</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-lg text-white/60">
                Book a free strategy session and we&apos;ll show you exactly how
                we&apos;d 2x your results in the next 90 days.
              </p>

              <form
                onSubmit={(e) => e.preventDefault()}
                className="mx-auto mt-9 flex max-w-md flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  placeholder="Enter your work email"
                  className="w-full rounded-full border border-white/12 bg-white/5 px-5 py-3.5 text-sm text-white placeholder:text-white/40 outline-none transition-colors focus:border-electric-400/60 focus:bg-white/8"
                />
                <button type="submit" className="btn-primary shrink-0">
                  Get started
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
              <p className="mt-4 text-xs text-white/40">
                No contracts. No fluff. Just results.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
