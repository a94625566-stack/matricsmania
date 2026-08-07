import Reveal from "../ui/reveal";

const brands = [
  "Nebula",
  "Quantix",
  "Vertex",
  "Lumen",
  "Orbit",
  "Northwind",
  "Zenith",
  "Pulse",
  "Catalyst",
  "Forma",
];

export default function Marquee() {
  return (
    <section className="relative border-y border-white/5 bg-ink-900/40 py-12">
      <div className="container-x">
        <Reveal>
          <p className="text-center text-sm font-medium uppercase tracking-[0.25em] text-white/40">
            Trusted by industry-leading brands worldwide
          </p>
        </Reveal>
      </div>
      <div className="relative mt-8 mask-fade-x overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-14 pr-14">
          {[...brands, ...brands].map((b, i) => (
            <span
              key={i}
              className="font-display text-2xl font-bold text-white/30 transition-colors hover:text-white/70 sm:text-3xl"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
