import { useEffect, useState } from "react";
import Lenis from "lenis";
import { useTranslation } from "react-i18next";
import { ArrowUpRight } from "lucide-react";
import LandingNav from "@/components/landing/LandingNav";
import Hero3DStage from "@/components/landing/Hero3DStage";
import ArtistStorySection from "@/components/landing/ArtistStorySection";
import Gallery3DSection from "@/components/landing/Gallery3DSection";
import ExperienceSection from "@/components/landing/ExperienceSection";
import EncountersSection from "@/components/landing/EncountersSection";
import VisitPlannerSection from "@/components/landing/VisitPlannerSection";

export default function Home() {
  const { t } = useTranslation();
  const [selectedExperience, setSelectedExperience] = useState<
    "atelier" | "ipanema" | "commission"
  >("atelier");
  const [inquiredArtwork, setInquiredArtwork] = useState<string | null>(null);
  const [showMobileFab, setShowMobileFab] = useState(false);

  // Silky smooth scroll choreography on wheel while preserving native touch momentum on iOS/Android
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReduced || isCoarsePointer) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // Mobile floating Visit pill: only between Hero and Visit Planner, and only while the
  // visitor scrolls up (hidden while reading downwards so it never covers headings/buttons)
  useEffect(() => {
    let lastY = window.scrollY;
    let scrollingUp = false;
    const onScroll = () => {
      const heroEl = document.getElementById("hero");
      const visitEl = document.getElementById("visitar");
      if (!heroEl || !visitEl) return;

      const y = window.scrollY;
      if (Math.abs(y - lastY) > 8) {
        scrollingUp = y < lastY;
        lastY = y;
      }

      const pastHero = heroEl.getBoundingClientRect().bottom < window.innerHeight * 0.4;
      const inVisit = visitEl.getBoundingClientRect().top < window.innerHeight * 0.78;
      setShowMobileFab(pastHero && !inVisit && scrollingUp);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleInquireArtwork = (artworkTitle: string) => {
    setInquiredArtwork(artworkTitle);
    setSelectedExperience("commission");
    scrollToSection("#visitar");
  };

  const handleSelectExperience = (expKey: "atelier" | "ipanema" | "commission") => {
    setSelectedExperience(expKey);
    scrollToSection("#visitar");
  };

  return (
    <div className="min-h-screen bg-[#11100E] text-[#F4EFE6]">
      <LandingNav />

      <main>
        {/* ACT I: Iconic Rooftop Photo Portal + Real Three.js 3D Scroll Journey */}
        <Hero3DStage
          onExploreClick={() => scrollToSection("#historia")}
          onVisitClick={() => scrollToSection("#visitar")}
        />

        {/* ACT II: Who Is Béro — Origin, Story, Territory Palette & Monumental Impact */}
        <ArtistStorySection />

        {/* ACT III: Interactive Three.js 3D Stretched Canvas Gallery & Brasileirinhos */}
        <Gallery3DSection onInquireArtwork={handleInquireArtwork} />

        {/* ACT IV: Tourist Experience in Rio — Caza do Béro, Ipanema & Travel-Ready Canvases */}
        <ExperienceSection onSelectExperience={handleSelectExperience} />

        {/* ACT V: 47 Countries, Real Tourist & Cultural Icon Encounters, Exhibitions Ledger */}
        <EncountersSection />

        {/* ACT VI: Interactive Visit Planner & Editorial Footer */}
        <VisitPlannerSection
          selectedExperience={selectedExperience}
          onChangeExperience={setSelectedExperience}
          inquiredArtwork={inquiredArtwork}
          onClearArtwork={() => setInquiredArtwork(null)}
        />
      </main>

      {/* Compact Right-Thumb Mobile Floating Pill (never covers reading text across viewport, desktop untouched) */}
      <div
        className={`fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 transition-all duration-300 md:hidden ${
          showMobileFab
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        <button
          onClick={() => scrollToSection("#visitar")}
          className="inline-flex min-h-[46px] items-center gap-2 border border-[#F4EFE6]/20 bg-[#D94B2B] px-4 py-2.5 text-[11px] font-semibold tracking-[0.12em] text-[#F4EFE6] uppercase shadow-[0_14px_34px_rgba(0,0,0,0.55)] backdrop-blur-md active:scale-95"
        >
          <span>{t("nav.cta")}</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
