import SiteHeader from "@/components/site-header";
import BackToTop from "@/components/back-to-top";
import SiteFooter from "@/components/site-footer";
import Hero from "@/components/sections/hero";
import Marquee from "@/components/sections/marquee";
import Impact from "@/components/sections/impact";
import Features from "@/components/sections/features";
import CtaBanner from "@/components/sections/cta-banner";
import Services from "@/components/sections/services";
import Solutions from "@/components/sections/solutions";
import Support from "@/components/sections/support";
import CtaFinal from "@/components/sections/cta-final";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      {/* ambient page background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-noise opacity-[0.015]" />
      </div>

      <SiteHeader />
      <Hero />
      <Marquee />
      <Impact />
      <Features />
      <CtaBanner />
      <Services />
      <Solutions />
      <Support />
      <CtaFinal />
      <SiteFooter />
      <BackToTop />
    </main>
  );
}
