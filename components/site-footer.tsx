import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";

const cols = [
  {
    title: "Services",
    links: ["SEO", "Paid Advertising", "Social Media", "Content & Creative", "Web Design"],
  },
  {
    title: "Company",
    links: ["About us", "Case studies", "Careers", "Blog", "Contact"],
  },
  {
    title: "Resources",
    links: ["Free audit", "Playbooks", "Webinars", "Pricing", "FAQ"],
  },
];

export default function SiteFooter() {
  return (
    <footer className="relative border-t border-white/8 bg-ink-950">
      <div className="container-x py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* brand */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-electric-500 to-navy-700 shadow-glow">
                <span className="font-display text-lg font-bold text-white">
                  M
                </span>
              </span>
              <span className="font-display text-xl font-bold text-white">
                Matricks
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              A full-service digital marketing agency turning clicks into
              customers with data-driven strategy and bold creative.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {[Facebook, Instagram, Linkedin, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="social"
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-white/55 transition-colors hover:border-electric-400/40 hover:text-electric-200"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {cols.map((c) => (
              <div key={c.title}>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80">
                  {c.title}
                </h4>
                <ul className="mt-4 space-y-3">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="text-sm text-white/50 transition-colors hover:text-electric-200"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-7 sm:flex-row">
          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} Matricks Agency. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-white/40">
            <a href="#" className="transition-colors hover:text-white">
              Privacy
            </a>
            <a href="#" className="transition-colors hover:text-white">
              Terms
            </a>
            <a href="#" className="transition-colors hover:text-white">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
