import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MoveHorizontal,
  X,
} from "lucide-react";
import { ARTWORKS, type ArtworkItem } from "@/data/beroContent";
import Gallery3DCanvas from "./Gallery3DCanvas";

interface Gallery3DSectionProps {
  onInquireArtwork: (artworkTitle: string) => void;
}

const PILLAR_COLORS = ["#E8A838", "#1D4ED8", "#145C3E", "#D94B2B"];

export default function Gallery3DSection({ onInquireArtwork }: Gallery3DSectionProps) {
  const { t } = useTranslation();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxArt, setLightboxArt] = useState<ArtworkItem | null>(null);

  const currentArt = ARTWORKS[selectedIndex];
  const pillars = t("landing.gallery.pillars", { returnObjects: true }) as string[];

  const currentTitle = t(`landing.gallery.artworks.${currentArt.key}.title`);
  const currentSubtitle = t(`landing.gallery.artworks.${currentArt.key}.subtitle`);
  const currentStory = t(`landing.gallery.artworks.${currentArt.key}.story`);

  const handlePrev = () =>
    setSelectedIndex((prev) => (prev - 1 + ARTWORKS.length) % ARTWORKS.length);
  const handleNext = () => setSelectedIndex((prev) => (prev + 1) % ARTWORKS.length);

  return (
    <section
      id="obras"
      className="canvas-grain relative overflow-hidden bg-[#11100E] py-16 text-[#F4EFE6] md:py-32 lg:py-36"
    >
      <div className="container">
        {/* === TOP: BRASILEIRINHOS MANIFESTO BAND === */}
        <div className="grid grid-cols-1 gap-8 border-b border-[#F4EFE6]/12 pb-12 md:gap-10 md:pb-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="mb-5 flex items-center gap-3 md:mb-6">
              <span className="h-0.5 w-10 bg-[#E8A838]" />
              <span className="font-catalog text-[11px] leading-snug tracking-[0.16em] sm:text-xs sm:tracking-[0.22em] text-[#E8A838] uppercase">
                {t("landing.gallery.tag")}
              </span>
            </div>

            <h2 className="font-art text-[clamp(1.25rem,6.3vw,3.75rem)] leading-[1.05] font-extrabold tracking-tight text-[#F4EFE6] uppercase lg:text-[clamp(2.5rem,4.2vw,3.75rem)]">
              {t("landing.gallery.manifesto_title")}
            </h2>

            <blockquote className="font-editorial mt-5 text-xl italic leading-snug text-[#F4EFE6]/92 sm:mt-6 sm:text-3xl">
              {t("landing.gallery.manifesto_quote")}
            </blockquote>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F4EFE6]/65 sm:mt-5 sm:text-base">
              {t("landing.gallery.manifesto_note")}
            </p>
          </div>

          {/* 4 Chromatic Pillars — 2x2 grid on mobile, vertical stack on desktop */}
          <div className="grid grid-cols-2 gap-2.5 lg:col-span-4 lg:flex lg:flex-col lg:items-end lg:gap-3">
            {Array.isArray(pillars) &&
              pillars.map((pillar, idx) => (
                <div
                  key={pillar}
                  className="flex min-h-[52px] w-full items-center justify-between gap-3 border border-[#F4EFE6]/10 bg-[#1B1917]/80 px-3.5 py-2.5 lg:min-h-0 lg:max-w-xs lg:px-4"
                >
                  <span className="font-catalog text-[10.5px] leading-snug tracking-[0.12em] text-[#F4EFE6]/85 uppercase sm:text-xs sm:tracking-[0.14em]">
                    {pillar}
                  </span>
                  <span
                    className="h-4 w-4 shrink-0 sm:h-5 sm:w-5"
                    style={{ backgroundColor: PILLAR_COLORS[idx % PILLAR_COLORS.length] }}
                  />
                </div>
              ))}
          </div>
        </div>

        {/* === CENTER: INTERACTIVE 3D STRETCHED CANVAS GALLERY === */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 md:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* 3D WebGL Canvas Stage */}
          <div className="relative lg:col-span-7">
            <div className="relative border border-[#F4EFE6]/10 bg-gradient-to-b from-[#1A1815] to-[#11100E] p-3 sm:p-5">
              {/* Top Catalog Strip with mobile thumb prev/next + accessible fullscreen tap target */}
              <div className="flex items-center justify-between border-b border-[#F4EFE6]/10 pb-2.5">
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: currentArt.accent }}
                  />
                  <span className="font-catalog text-[11px] tracking-[0.2em] text-[#F4EFE6]/70 uppercase">
                    OBRA 0{selectedIndex + 1} / 0{ARTWORKS.length}
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={handlePrev}
                    className="inline-flex h-10 w-10 items-center justify-center border border-[#F4EFE6]/12 text-[#F4EFE6]/80 transition-colors hover:border-[#E8A838] hover:text-[#E8A838] lg:hidden"
                    aria-label="Obra anterior"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="inline-flex h-10 w-10 items-center justify-center border border-[#F4EFE6]/12 text-[#F4EFE6]/80 transition-colors hover:border-[#E8A838] hover:text-[#E8A838] lg:hidden"
                    aria-label="Próxima obra"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setLightboxArt(currentArt)}
                    className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center gap-1.5 border border-[#F4EFE6]/12 px-2.5 font-catalog text-[11px] tracking-[0.12em] text-[#F4EFE6]/80 uppercase transition-colors hover:border-[#E8A838] hover:text-[#E8A838] sm:border-0 sm:px-2"
                    aria-label={t("landing.gallery.zoom_btn")}
                  >
                    <Maximize2 className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                    <span className="hidden sm:inline">{t("landing.gallery.zoom_btn")}</span>
                  </button>
                </div>
              </div>

              {/* Real Three.js 3D Stretched Canvas */}
              <Gallery3DCanvas artwork={currentArt} />

              {/* Drag Hint Footer — native mobile touch text on phone, cursor text on desktop */}
              <div className="flex items-center justify-between gap-2 border-t border-[#F4EFE6]/10 pt-3">
                <div className="flex items-center gap-2 text-[#F4EFE6]/60">
                  <MoveHorizontal className="h-3.5 w-3.5 shrink-0 text-[#E8A838]" />
                  <span className="font-catalog text-[10px] tracking-[0.1em] uppercase md:hidden">
                    {t("landing.gallery.drag_hint_mobile")}
                  </span>
                  <span className="hidden font-catalog text-[10px] tracking-[0.1em] uppercase md:inline">
                    {t("landing.gallery.drag_hint")}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  {currentArt.palette.map((hex) => (
                    <span
                      key={hex}
                      className="h-3 w-3 border border-white/20"
                      style={{ backgroundColor: hex }}
                      title={hex}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Curatorial Placard */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentArt.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-5 sm:space-y-6"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="h-1 w-10"
                    style={{ backgroundColor: currentArt.accent }}
                  />
                  <span className="font-catalog text-xs tracking-[0.18em] text-[#F4EFE6]/65 uppercase">
                    {t("landing.gallery.medium")} · {currentArt.year}
                  </span>
                </div>

                <div>
                  <h3 className="font-editorial text-2xl font-semibold leading-tight text-[#F4EFE6] sm:text-4xl">
                    {currentTitle}
                  </h3>
                  <p className="font-editorial mt-2 text-base italic text-[#E8A838] sm:text-lg">
                    {currentSubtitle}
                  </p>
                </div>

                <p className="text-[15px] leading-[1.75] text-[#F4EFE6]/78 sm:text-base">
                  {currentStory}
                </p>

                <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 sm:pt-2">
                  <button
                    onClick={() => onInquireArtwork(currentTitle)}
                    className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#D94B2B] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#F4EFE6] uppercase transition-all hover:bg-[#E85B3A] sm:w-auto"
                  >
                    <span>{t("landing.gallery.inquire_btn")}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <button
                    onClick={() => setLightboxArt(currentArt)}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 border border-[#F4EFE6]/25 px-5 py-3 text-xs font-medium tracking-[0.14em] text-[#F4EFE6]/85 uppercase transition-colors hover:border-[#E8A838] hover:text-[#E8A838] sm:w-auto sm:py-3.5"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>{t("landing.gallery.zoom_btn")}</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* === BOTTOM: ARTWORK FILMSTRIP SELECTOR — Smooth Horizontal Swipe on Mobile, 6-Col Grid on Desktop === */}
        <div className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:scroll-px-0 lg:mt-12 lg:grid lg:grid-cols-6 lg:overflow-visible lg:px-0 lg:pb-0">
          {ARTWORKS.map((art, idx) => {
            const active = idx === selectedIndex;
            return (
              <button
                key={art.id}
                onClick={() => setSelectedIndex(idx)}
                className={`group relative w-[156px] shrink-0 snap-start overflow-hidden border text-left transition-all duration-300 lg:w-auto ${
                  active
                    ? "border-[#E8A838] bg-[#1E1B18] shadow-[0_12px_30px_-10px_rgba(232,168,56,0.35)]"
                    : "border-[#F4EFE6]/12 bg-[#161412] opacity-75 hover:border-[#F4EFE6]/40 hover:opacity-100"
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={art.image}
                    alt={t(`landing.gallery.artworks.${art.key}.title`)}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-2.5">
                  <p className="font-catalog text-[10px] tracking-[0.16em] text-[#E8A838]">
                    0{idx + 1} · {art.year}
                  </p>
                  <p className="mt-1 line-clamp-2 min-h-[2.5em] text-xs leading-tight font-medium text-[#F4EFE6]">
                    {t(`landing.gallery.artworks.${art.key}.title`)}
                  </p>
                </div>
                {active && (
                  <span
                    className="absolute inset-x-0 bottom-0 h-0.5"
                    style={{ backgroundColor: art.accent }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Museum Zoom Lightbox */}
      <AnimatePresence>
        {lightboxArt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxArt(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#090807]/96 p-3 backdrop-blur-xl sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92dvh] w-full max-w-5xl overflow-y-auto border border-[#F4EFE6]/15 bg-[#141210] p-4 sm:p-6"
            >
              <button
                onClick={() => setLightboxArt(null)}
                className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center border border-[#F4EFE6]/25 bg-[#11100E]/90 text-[#F4EFE6] transition-colors hover:border-[#E8A838] hover:text-[#E8A838] sm:right-4 sm:top-4"
                aria-label="Fechar"
              >
                <X className="h-5 w-5" />
              </button>

              <img
                src={lightboxArt.image}
                alt={t(`landing.gallery.artworks.${lightboxArt.key}.title`)}
                className="mx-auto max-h-[65dvh] w-auto object-contain shadow-2xl sm:max-h-[72vh]"
              />

              <div className="mt-5 flex flex-col justify-between gap-4 border-t border-[#F4EFE6]/10 pt-4 sm:flex-row sm:items-center">
                <div>
                  <h4 className="font-editorial text-xl font-semibold text-[#F4EFE6] sm:text-2xl">
                    {t(`landing.gallery.artworks.${lightboxArt.key}.title`)}
                  </h4>
                  <p className="font-catalog text-xs tracking-wider text-[#F4EFE6]/60 uppercase">
                    {t("landing.gallery.medium")} · {lightboxArt.year} · Bernardo Araújo (Béro)
                  </p>
                </div>
                <button
                  onClick={() => {
                    const title = t(`landing.gallery.artworks.${lightboxArt.key}.title`);
                    setLightboxArt(null);
                    onInquireArtwork(title);
                  }}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#D94B2B] px-5 py-3 text-xs font-semibold tracking-wider text-[#F4EFE6] uppercase hover:bg-[#E85B3A] sm:w-auto"
                >
                  <span>{t("landing.gallery.inquire_btn")}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
