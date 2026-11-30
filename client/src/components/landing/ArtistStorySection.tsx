import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, useScroll, useTransform } from "framer-motion";
import { PALETTE_SWATCHES } from "@/data/beroContent";

export default function ArtistStorySection() {
  const { t } = useTranslation();
  const [activeSwatch, setActiveSwatch] = useState(PALETTE_SWATCHES[0]);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const mainPhotoY = useTransform(scrollYProgress, [0, 1], [28, -28]);
  const insetPhotoY = useTransform(scrollYProgress, [0, 1], [50, -42]);

  // Parallax only on the desktop two-column layout; in the stacked mobile/tablet
  // layout the offset pushed the inset photo over the caption and the headline.
  const [parallaxOn, setParallaxOn] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const sync = () => setParallaxOn(mql.matches);
    sync();
    mql.addEventListener("change", sync);
    return () => mql.removeEventListener("change", sync);
  }, []);

  return (
    <section
      id="historia"
      ref={sectionRef}
      className="linen-texture relative overflow-hidden py-16 text-[#161412] md:py-32 lg:py-40"
    >
      {/* Signature vertical 4-color Brazilian stripe */}
      <div
        className="pointer-events-none absolute right-0 top-24 hidden h-80 w-2.5 flex-col lg:flex"
        aria-hidden="true"
      >
        <span className="flex-1 bg-[#E8A838]" />
        <span className="flex-1 bg-[#1D4ED8]" />
        <span className="flex-1 bg-[#145C3E]" />
        <span className="flex-1 bg-[#D94B2B]" />
      </div>

      <div className="container">
        {/* Eyebrow */}
        <div className="mb-8 flex items-center gap-3 md:mb-16">
          <span className="h-0.5 w-10 bg-[#D94B2B]" />
          <span className="font-catalog text-[11px] leading-snug tracking-[0.16em] sm:text-xs sm:tracking-[0.22em] text-[#5A534A] uppercase">
            {t("landing.story.tag")}
          </span>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left: Asymmetric Parallax Editorial Portraits */}
          <div className="relative lg:col-span-5">
            <motion.div style={parallaxOn ? { y: mainPhotoY } : undefined} className="relative">
              <div className="relative overflow-hidden bg-[#161412] shadow-[0_30px_70px_-24px_rgba(22,20,18,0.4)]">
                <img
                  src="/images/bero/portrait-varal.jpg"
                  alt="Béro pintando tela no varal com pincel atrás da orelha"
                  loading="lazy"
                  className="aspect-[4/4.6] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03] sm:aspect-[4/5]"
                />
              </div>
              <p className="mt-3 max-w-full font-catalog text-[10.5px] leading-snug tracking-[0.06em] text-[#5A534A] lg:max-w-[44%]">
                {t("landing.story.portrait_caption")}
              </p>
            </motion.div>

            {/* Offset Secondary Studio Frame */}
            <motion.div
              style={parallaxOn ? { y: insetPhotoY } : undefined}
              className="mt-6 ml-auto w-[78%] border-4 border-[#F4EFE6] bg-[#161412] shadow-[0_24px_54px_-18px_rgba(22,20,18,0.38)] sm:w-[62%] lg:-mt-16 lg:-mr-8 lg:relative lg:z-10"
            >
              <img
                src="/images/bero/hero-profile.jpg"
                alt="Béro focado pintando acrílico sobre tela no Cantagalo"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="bg-[#161412] px-3.5 py-2">
                <p className="font-catalog text-[10px] tracking-[0.12em] text-[#F4EFE6]/75 uppercase">
                  {t("landing.story.inset_caption")}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right: Narrative, Interactive Territory Palette & Monumental Stats */}
          <div className="lg:col-span-7 lg:pl-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65 }}
              className="font-editorial whitespace-pre-line text-3xl font-semibold leading-[1.06] tracking-[-0.02em] text-[#161412] sm:text-5xl lg:text-6xl"
            >
              {t("landing.story.title")}
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="mt-6 space-y-5 text-[15.5px] leading-[1.76] text-[#2F2A25] md:mt-8 md:space-y-6 md:text-lg"
            >
              <p>{t("landing.story.p1")}</p>
              <p>{t("landing.story.p2")}</p>
            </motion.div>

            {/* Interactive Territory Pigment Palette — Horizontal Swipe on Mobile, Wrap on Desktop */}
            <div className="mt-8 border-y border-[#161412]/14 py-6 md:mt-10 md:py-7">
              <p className="font-catalog text-[10.5px] tracking-[0.18em] text-[#5A534A] uppercase sm:text-[11px]">
                {t("landing.story.palette_label")}
              </p>

              <div className="no-scrollbar -mx-5 mt-3.5 flex snap-x scroll-px-5 flex-nowrap items-center gap-2.5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:snap-none sm:mt-4 sm:flex-wrap sm:gap-3 sm:overflow-visible sm:px-0 sm:pb-0">
                {PALETTE_SWATCHES.map((swatch) => {
                  const isActive = activeSwatch.id === swatch.id;
                  return (
                    <button
                      key={swatch.id}
                      onClick={() => setActiveSwatch(swatch)}
                      onMouseEnter={() => setActiveSwatch(swatch)}
                      className={`group flex min-h-[44px] shrink-0 snap-start items-center gap-2.5 border px-3.5 py-2 transition-all duration-300 ${
                        isActive
                          ? "border-[#161412] bg-[#161412] text-[#F4EFE6]"
                          : "border-[#161412]/15 bg-[#EAE2D4]/65 text-[#161412] hover:border-[#161412]/50"
                      }`}
                    >
                      <span
                        className="h-4 w-4 shrink-0 border border-white/25 shadow-sm"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span className="whitespace-nowrap text-xs font-medium">
                        {t(`landing.story.palette.${swatch.key}.name`)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center gap-3">
                <span
                  className="h-2.5 w-9 shrink-0 transition-colors duration-300"
                  style={{ backgroundColor: activeSwatch.hex }}
                />
                <p className="font-editorial text-[15px] leading-snug italic text-[#3E3831] sm:text-base">
                  {t(`landing.story.palette.${activeSwatch.key}.meaning`)}
                </p>
              </div>
            </div>

            {/* Monumental Editorial Metrics — 3-col on every width */}
            <div className="mt-8 grid grid-cols-3 gap-4 sm:mt-10 sm:gap-8">
              <div className="border-t-2 border-[#D94B2B] pt-3.5 sm:pt-4">
                <span className="font-editorial text-4xl font-semibold tracking-tight text-[#D94B2B] sm:text-5xl md:text-6xl">
                  {t("landing.story.stat_years_num")}
                </span>
                <p className="mt-1.5 font-catalog text-[10px] leading-snug tracking-[0.08em] text-[#161412] uppercase sm:mt-2 sm:text-xs sm:tracking-[0.12em]">
                  {t("landing.story.stat_years_label")}
                </p>
              </div>

              <div className="border-t-2 border-[#1D4ED8] pt-3.5 sm:pt-4">
                <span className="font-editorial text-4xl font-semibold tracking-tight text-[#1D4ED8] sm:text-5xl md:text-6xl">
                  {t("landing.story.stat_countries_num")}
                </span>
                <p className="mt-1.5 font-catalog text-[10px] leading-snug tracking-[0.08em] text-[#161412] uppercase sm:mt-2 sm:text-xs sm:tracking-[0.12em]">
                  {t("landing.story.stat_countries_label")}
                </p>
              </div>

              <div className="border-t-2 border-[#145C3E] pt-3.5 sm:pt-4">
                <span className="font-editorial text-4xl font-semibold tracking-tight text-[#145C3E] sm:text-5xl md:text-6xl">
                  {t("landing.story.stat_medals_num")}
                </span>
                <p className="mt-1.5 font-catalog text-[10px] leading-snug tracking-[0.08em] text-[#161412] uppercase sm:mt-2 sm:text-xs">
                  {t("landing.story.stat_medals_label")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
