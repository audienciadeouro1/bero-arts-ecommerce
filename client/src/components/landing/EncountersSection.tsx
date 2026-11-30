import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { COUNTRIES_ROW_1, COUNTRIES_ROW_2, ENCOUNTERS } from "@/data/beroContent";

interface TimelineEntry {
  period: string;
  title: string;
  detail: string;
}

export default function EncountersSection() {
  const { t } = useTranslation();
  const timeline = t("landing.encounters.timeline", {
    returnObjects: true,
  }) as TimelineEntry[];

  // Live "02 / 04" counter for the mobile swipe strip
  const stripRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState(0);
  const handleStripScroll = () => {
    const el = stripRef.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const step = first.offsetWidth + 16; // card width + gap-4
    setActiveCard(Math.min(ENCOUNTERS.length - 1, Math.round(el.scrollLeft / step)));
  };

  return (
    <section
      id="mundo"
      className="canvas-grain relative overflow-hidden bg-[#11100E] py-16 text-[#F4EFE6] md:py-32 lg:py-36"
    >
      {/* Top 4-Color Ribbon */}
      <div className="bero-ribbon absolute inset-x-0 top-0 h-1" />

      <div className="container">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-5 md:gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-3 md:mb-5">
              <span className="h-0.5 w-10 bg-[#1D4ED8]" />
              <span className="font-catalog text-[11px] leading-snug tracking-[0.16em] sm:text-xs sm:tracking-[0.22em] text-[#93C5FD] uppercase">
                {t("landing.encounters.tag")}
              </span>
            </div>
            <h2 className="font-editorial whitespace-pre-line text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-[#F4EFE6] sm:text-5xl lg:text-6xl">
              {t("landing.encounters.title")}
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[15px] leading-relaxed text-[#F4EFE6]/72 md:text-lg">
              {t("landing.encounters.subtitle")}
            </p>
          </div>
        </div>
      </div>

      {/* Dual Infinite 47-Country Kinetic Typography Marquee */}
      <div className="mt-10 space-y-2.5 border-y border-[#F4EFE6]/10 py-5 md:mt-14 md:space-y-3 md:py-6">
        <div className="overflow-hidden">
          <div className="animate-bero-marquee flex items-center gap-6 whitespace-nowrap sm:gap-8">
            {[...COUNTRIES_ROW_1, ...COUNTRIES_ROW_1].map((country, idx) => (
              <span
                key={`${country}-${idx}`}
                className="inline-flex items-center gap-6 font-art text-xl font-bold tracking-tight text-[#F4EFE6]/85 uppercase sm:gap-8 sm:text-3xl"
              >
                <span>{country}</span>
                <span className="h-1.5 w-1.5 bg-[#D94B2B] sm:h-2 sm:w-2" />
              </span>
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="animate-bero-marquee-reverse flex items-center gap-6 whitespace-nowrap sm:gap-8">
            {[...COUNTRIES_ROW_2, ...COUNTRIES_ROW_2].map((country, idx) => (
              <span
                key={`${country}-${idx}`}
                className="inline-flex items-center gap-6 font-editorial text-xl italic text-[#E8A838]/75 sm:gap-8 sm:text-3xl"
              >
                <span>{country}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#145C3E]" />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Living Encounters Real Photography — Edge-Peeking Swipe Strip on Mobile, Asymmetric 4-Col Grid on Desktop */}
      <div className="container mt-10 md:mt-16">
        <div className="mb-3 flex items-center justify-between text-[#F4EFE6]/55 lg:hidden">
          <span className="font-catalog text-[10px] tracking-[0.18em] uppercase">
            {String(activeCard + 1).padStart(2, "0")} / {String(ENCOUNTERS.length).padStart(2, "0")}
          </span>
          <span className="font-catalog text-[10px] tracking-[0.16em] text-[#E8A838] uppercase">
            ← {t("landing.gallery.swipe_hint")} →
          </span>
        </div>

        <div
          ref={stripRef}
          onScroll={handleStripScroll}
          className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-3 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:scroll-px-0 lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {ENCOUNTERS.map((enc, idx) => (
            <motion.figure
              key={enc.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              className={`group flex w-[78vw] max-w-[300px] shrink-0 snap-start flex-col overflow-hidden border border-[#F4EFE6]/12 bg-[#191715] lg:w-auto lg:max-w-none ${
                idx % 2 === 1 ? "lg:mt-8" : ""
              }`}
            >
              <div className={`relative w-full overflow-hidden ${enc.aspect}`}>
                <img
                  src={enc.image}
                  alt={t(`landing.encounters.items.${enc.key}.title`)}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11100E]/70 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-30" />
              </div>
              <figcaption className="flex-1 p-4 sm:p-5">
                <p className="font-art text-sm font-bold tracking-wide text-[#E8A838] uppercase">
                  {t(`landing.encounters.items.${enc.key}.title`)}
                </p>
                <p className="mt-1.5 text-sm leading-snug text-[#F4EFE6]/72">
                  {t(`landing.encounters.items.${enc.key}.role`)}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Exhibitions & Official Recognition Ledger */}
        <div className="mt-16 border-t border-[#F4EFE6]/12 pt-12 md:mt-24 md:pt-16">
          <div className="grid grid-cols-1 gap-8 md:gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-2.5 text-[#E8A838]">
                <Award className="h-5 w-5" />
                <span className="font-catalog text-[11px] tracking-[0.16em] uppercase sm:text-xs sm:tracking-[0.2em]">
                  {t("landing.encounters.trajectory_tag")}
                </span>
              </div>
              <h3 className="font-editorial mt-3.5 text-2xl font-semibold leading-tight text-[#F4EFE6] sm:mt-4 sm:text-4xl">
                {t("landing.encounters.trajectory_title")}
              </h3>
            </div>

            <div className="divide-y divide-[#F4EFE6]/12 border-y border-[#F4EFE6]/12 lg:col-span-8">
              {Array.isArray(timeline) &&
                timeline.map((item) => (
                  <div
                    key={item.period + item.title}
                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-3 sm:py-6"
                  >
                    <span className="font-catalog text-[11px] tracking-[0.16em] text-[#D94B2B] uppercase sm:col-span-3 sm:text-xs">
                      {item.period}
                    </span>
                    <div className="sm:col-span-9">
                      <h4 className="font-editorial text-lg leading-snug font-semibold text-[#F4EFE6] sm:text-xl">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-[#F4EFE6]/68 sm:mt-1.5">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
