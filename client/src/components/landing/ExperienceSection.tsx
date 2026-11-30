import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Compass, MapPin, Plane, ShieldCheck, Palette, ArrowUpRight } from "lucide-react";

interface ExperienceSectionProps {
  onSelectExperience: (expKey: "atelier" | "ipanema" | "commission") => void;
}

export default function ExperienceSection({ onSelectExperience }: ExperienceSectionProps) {
  const { t } = useTranslation();

  const cards = [
    {
      key: "atelier" as const,
      expId: "atelier" as const,
      image: "/images/bero/hero-wide.jpg",
      accent: "#D94B2B",
      imgPos: "object-center",
    },
    {
      key: "ipanema" as const,
      expId: "ipanema" as const,
      image: "/images/bero/exp-ipanema-beach.jpg",
      accent: "#1D4ED8",
      imgPos: "object-[50%_18%]",
    },
    {
      key: "travel" as const,
      expId: "commission" as const,
      image: "/images/bero/exp-stairs-mural.jpg",
      accent: "#145C3E",
      imgPos: "object-[50%_25%]",
    },
  ];

  const trustItems = [
    {
      icon: MapPin,
      title: t("landing.experience.trust.location_title"),
      desc: t("landing.experience.trust.location_desc"),
      color: "#D94B2B",
    },
    {
      icon: ShieldCheck,
      title: t("landing.experience.trust.safe_title"),
      desc: t("landing.experience.trust.safe_desc"),
      color: "#145C3E",
    },
    {
      icon: Plane,
      title: t("landing.experience.trust.luggage_title"),
      desc: t("landing.experience.trust.luggage_desc"),
      color: "#1D4ED8",
    },
    {
      icon: Palette,
      title: t("landing.experience.trust.direct_title"),
      desc: t("landing.experience.trust.direct_desc"),
      color: "#E8A838",
    },
  ];

  return (
    <section
      id="experiencia"
      className="linen-texture relative overflow-hidden py-16 text-[#161412] md:py-32 lg:py-36"
    >
      <div className="container">
        {/* Header */}
        <div className="grid grid-cols-1 gap-5 md:gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-3 md:mb-5">
              <span className="h-0.5 w-10 bg-[#D94B2B]" />
              <span className="font-catalog text-[11px] leading-snug tracking-[0.16em] sm:text-xs sm:tracking-[0.22em] text-[#5A534A] uppercase">
                {t("landing.experience.tag")}
              </span>
            </div>
            <h2 className="font-editorial whitespace-pre-line text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-[#161412] sm:text-5xl lg:text-6xl">
              {t("landing.experience.title")}
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[15px] leading-relaxed text-[#3B352F] md:text-lg">
              {t("landing.experience.subtitle")}
            </p>
          </div>
        </div>

        {/* Panoramic Real View from Cantagalo Banner */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="relative mt-8 overflow-hidden bg-[#161412] shadow-[0_28px_70px_-24px_rgba(22,20,18,0.4)] md:mt-12"
        >
          <img
            src="/images/bero/exp-view-rio.jpg"
            alt="Vista real do Cantagalo e Pavão-Pavãozinho olhando para Ipanema e o Morro Dois Irmãos"
            loading="lazy"
            className="h-[220px] w-full object-cover object-center sm:h-[360px] lg:h-[420px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#11100E]/75 via-[#11100E]/10 to-transparent" />
          <div className="absolute bottom-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-4 sm:bottom-7 sm:left-8 sm:right-8">
            <div className="inline-flex items-center gap-2 border border-[#F4EFE6]/25 bg-[#11100E]/72 px-3 py-1.5 backdrop-blur-md sm:gap-2.5 sm:px-4 sm:py-2">
              <Compass className="h-3.5 w-3.5 shrink-0 text-[#E8A838] sm:h-4 sm:w-4" />
              <span className="font-catalog text-[9.5px] tracking-[0.14em] text-[#F4EFE6] uppercase sm:text-xs sm:tracking-[0.18em]">
                {t("landing.experience.view_badge")}
              </span>
            </div>
            <span className="hidden font-catalog text-[11px] tracking-[0.2em] text-[#F4EFE6]/80 uppercase sm:inline">
              MORRO DOIS IRMÃOS · IPANEMA · PPG
            </span>
          </div>
        </motion.div>

        {/* Three Curated Tourist Experience Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:mt-12 lg:grid-cols-3 lg:gap-7">
          {cards.map((card, i) => (
            <motion.article
              key={card.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="group flex flex-col justify-between border border-[#161412]/12 bg-[#FAF7F2] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#161412]/35 hover:shadow-[0_28px_56px_-24px_rgba(22,20,18,0.28)]"
            >
              <div>
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#161412] sm:aspect-[4/3]">
                  <img
                    src={card.image}
                    alt={t(`landing.experience.cards.${card.key}.title`)}
                    loading="lazy"
                    className={`h-full w-full object-cover ${card.imgPos} transition-transform duration-700 group-hover:scale-105`}
                  />
                  <div
                    className="absolute left-3.5 top-3.5 px-2.5 py-1 font-catalog text-[10px] font-medium tracking-[0.16em] text-[#F4EFE6] uppercase sm:left-4 sm:top-4 sm:px-3"
                    style={{ backgroundColor: card.accent }}
                  >
                    {t(`landing.experience.cards.${card.key}.badge`)}
                  </div>
                </div>

                <div className="p-5 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="pt-1 font-catalog text-[10.5px] leading-snug tracking-[0.1em] text-[#5A534A] uppercase sm:text-xs sm:tracking-[0.14em]">
                      {t(`landing.experience.cards.${card.key}.location`)}
                    </span>
                    <span
                      className="font-editorial shrink-0 text-2xl leading-none font-semibold"
                      style={{ color: card.accent }}
                    >
                      {t(`landing.experience.cards.${card.key}.num`)}
                    </span>
                  </div>

                  <h3 className="font-editorial mt-3 text-[1.4rem] font-semibold leading-tight text-[#161412] sm:text-2xl">
                    {t(`landing.experience.cards.${card.key}.title`)}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#3F3A34] md:text-[15px]">
                    {t(`landing.experience.cards.${card.key}.description`)}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#161412]/10">
                <button
                  onClick={() => onSelectExperience(card.expId)}
                  className="inline-flex min-h-[50px] w-full items-center justify-between px-5 py-3.5 font-catalog text-xs font-medium tracking-[0.14em] text-[#161412] uppercase transition-colors group-hover:text-[#D94B2B] sm:px-7"
                >
                  <span>{t("nav.cta")}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Tourist Trust & Practical Logistics Strip — stacked rows on mobile, 2x2 on tablet, 4-col on desktop */}
        <div className="mt-12 grid grid-cols-1 gap-y-6 border-t border-[#161412]/15 pt-10 sm:mt-14 sm:grid-cols-2 sm:gap-6 sm:pt-12 lg:grid-cols-4">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex flex-row items-start gap-4">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center text-[#F4EFE6] sm:h-11 sm:w-11"
                  style={{ backgroundColor: item.color }}
                >
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div>
                  <h4 className="font-art pt-0.5 text-[13px] leading-snug font-bold tracking-wide text-[#161412] uppercase sm:text-sm">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-[#4C453E] sm:mt-1.5">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
