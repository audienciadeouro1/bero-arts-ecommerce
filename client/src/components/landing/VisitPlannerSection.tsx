import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { toast } from "sonner";
import {
  Instagram,
  Copy,
  Check,
  MapPin,
  ArrowUpRight,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { BERO_INSTAGRAM_HANDLE, BERO_INSTAGRAM_URL } from "@/data/beroContent";

interface VisitPlannerSectionProps {
  selectedExperience: "atelier" | "ipanema" | "commission";
  onChangeExperience: (exp: "atelier" | "ipanema" | "commission") => void;
  inquiredArtwork: string | null;
  onClearArtwork: () => void;
}

const GROUP_OPTIONS = ["1", "2", "3-4", "5+"];

export default function VisitPlannerSection({
  selectedExperience,
  onChangeExperience,
  inquiredArtwork,
  onClearArtwork,
}: VisitPlannerSectionProps) {
  const { t } = useTranslation();
  const [groupSize, setGroupSize] = useState("2");
  const [whenText, setWhenText] = useState("");
  const [copied, setCopied] = useState(false);

  const experienceOptions: Array<{ id: "atelier" | "ipanema" | "commission"; label: string }> = [
    { id: "atelier", label: t("landing.visit.exp_options.atelier") },
    { id: "ipanema", label: t("landing.visit.exp_options.ipanema") },
    { id: "commission", label: t("landing.visit.exp_options.commission") },
  ];

  const generatedMessage = useMemo(() => {
    const expLabel = t(`landing.visit.exp_options.${selectedExperience}`);
    const artworkNote = inquiredArtwork ? ` (${inquiredArtwork})` : "";
    const whenChunk = whenText.trim()
      ? `${t("landing.visit.msg_when_prefix")}${whenText.trim()}`
      : "";
    return t("landing.visit.msg_template", {
      experience: `${expLabel}${artworkNote}`,
      group: groupSize,
      when: whenChunk,
    });
  }, [t, selectedExperience, inquiredArtwork, groupSize, whenText]);

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopied(true);
      toast.success(t("landing.visit.copied_toast"));
      setTimeout(() => setCopied(false), 3000);
    } catch {
      toast.info(generatedMessage);
    }
  };

  const handleOpenInstagram = async () => {
    await copyMessage();
    window.open(BERO_INSTAGRAM_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="visitar"
      className="relative overflow-hidden bg-[#0C0B0A] pt-16 text-[#F4EFE6] md:pt-32"
    >
      {/* Subtle warm radial atmosphere */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-20 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(217,75,43,0.9) 0%, rgba(232,168,56,0.45) 45%, transparent 72%)",
        }}
      />

      <div className="container relative z-10">
        <div className="grid grid-cols-1 gap-8 md:gap-14 lg:grid-cols-12">
          {/* Header + Crest column (splits cleanly on mobile so form comes right after headline!) */}
          <div className="contents lg:col-span-5 lg:block">
            <div className="order-1">
              <div className="mb-4 flex items-center gap-3 md:mb-5">
                <span className="h-0.5 w-10 bg-[#D94B2B]" />
                <span className="font-catalog text-[11px] leading-snug tracking-[0.16em] sm:text-xs sm:tracking-[0.22em] text-[#E8A838] uppercase">
                  {t("landing.visit.tag")}
                </span>
              </div>

              <h2 className="font-editorial whitespace-pre-line text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-[#F4EFE6] sm:text-5xl">
                {t("landing.visit.title")}
              </h2>

              <p className="mt-4 text-[15px] leading-relaxed text-[#F4EFE6]/74 sm:mt-5 sm:text-base">
                {t("landing.visit.subtitle")}
              </p>
            </div>

            {/* Official Caza do Béro Ateliê Crest + Shop Bridge (sits below planner on mobile, left on desktop) */}
            <div className="order-3">
              <div className="overflow-hidden border border-[#F4EFE6]/12 bg-[#070706] lg:mt-10">
                <div className="flex items-center justify-center bg-black px-5 py-4 sm:px-6 sm:py-5">
                  <img
                    src="/images/bero/logo-caza-do-bero.jpg"
                    alt="Caza do Béro Ateliê"
                    loading="lazy"
                    className="max-h-24 w-auto object-contain sm:max-h-32"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#F4EFE6]/10 bg-[#141210] px-5 py-3.5 sm:py-4">
                  <div>
                    <p className="font-catalog text-[10px] tracking-[0.2em] text-[#E8A838] uppercase">
                      {t("landing.visit.address_label")}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#F4EFE6]">
                      {t("landing.visit.address_value")}
                    </p>
                  </div>
                  <a
                    href={BERO_INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 px-1 font-catalog text-xs text-[#D94B2B] transition-colors hover:text-[#E8A838]"
                  >
                    <Instagram className="h-3.5 w-3.5" />
                    <span>@{BERO_INSTAGRAM_HANDLE}</span>
                  </a>
                </div>
              </div>

              {/* Online Shop Bridge */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border border-[#F4EFE6]/10 bg-[#141210]/60 px-5 pt-3.5 pb-1.5 sm:mt-6 sm:py-3">
                <p className="text-xs text-[#F4EFE6]/65">{t("landing.visit.shop_note")}</p>
                <Link
                  href="/shop"
                  className="inline-flex min-h-[44px] items-center gap-2 font-catalog text-xs tracking-[0.14em] text-[#F4EFE6] uppercase transition-colors hover:text-[#E8A838]"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>{t("landing.visit.shop_cta")}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Interactive Tourist Visit Planner Card — Immediately 2nd on mobile right below headline! */}
          <div className="order-2 lg:order-none lg:col-span-7">
            <div className="border border-[#F4EFE6]/15 bg-[#151311] p-4 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.75)] sm:p-9">
              {inquiredArtwork && (
                <div className="mb-5 flex items-center justify-between gap-3 border border-[#E8A838]/40 bg-[#E8A838]/10 px-4 py-2.5 sm:mb-6">
                  <div className="flex items-center gap-2 text-xs text-[#F3C76B]">
                    <Sparkles className="h-3.5 w-3.5 shrink-0" />
                    <span>{inquiredArtwork}</span>
                  </div>
                  <button
                    onClick={onClearArtwork}
                    className="flex h-9 w-9 items-center justify-center font-catalog text-sm text-[#F4EFE6]/70 hover:text-[#F4EFE6]"
                    aria-label="Remover obra"
                  >
                    ×
                  </button>
                </div>
              )}

              {/* Step 1: Experience Choice */}
              <div>
                <label className="block font-catalog text-[11px] leading-snug tracking-[0.14em] text-[#E8A838] uppercase sm:tracking-[0.18em]">
                  {t("landing.visit.step_experience")}
                </label>
                <div className="mt-3 grid grid-cols-1 gap-2.5">
                  {experienceOptions.map((opt) => {
                    const active = selectedExperience === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onChangeExperience(opt.id)}
                        className={`flex min-h-[52px] items-center justify-between gap-3 border px-4 py-3 text-left text-sm leading-snug transition-all ${
                          active
                            ? "border-[#D94B2B] bg-[#D94B2B]/15 font-semibold text-[#F4EFE6]"
                            : "border-[#F4EFE6]/12 bg-[#1B1815] text-[#F4EFE6]/75 hover:border-[#F4EFE6]/30"
                        }`}
                      >
                        <span>{opt.label}</span>
                        <span
                          className={`h-3.5 w-3.5 shrink-0 rounded-full border ${
                            active
                              ? "border-[#D94B2B] bg-[#D94B2B]"
                              : "border-[#F4EFE6]/30"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2 & 3: Group Size + Dates (16px font on mobile prevents iOS Safari zoom!) */}
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="block font-catalog text-[11px] leading-snug tracking-[0.14em] text-[#F4EFE6]/65 uppercase sm:tracking-[0.18em]">
                    {t("landing.visit.step_group")}
                  </label>
                  <div className="mt-2.5 grid grid-cols-4 gap-2">
                    {GROUP_OPTIONS.map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setGroupSize(num)}
                        className={`min-h-[46px] border py-2.5 font-catalog text-xs transition-colors ${
                          groupSize === num
                            ? "border-[#E8A838] bg-[#E8A838] font-semibold text-[#11100E]"
                            : "border-[#F4EFE6]/15 bg-[#1B1815] text-[#F4EFE6]/80 hover:border-[#F4EFE6]/40"
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rio-dates"
                    className="block font-catalog text-[11px] leading-snug tracking-[0.14em] text-[#F4EFE6]/65 uppercase sm:tracking-[0.18em]"
                  >
                    {t("landing.visit.step_when")}
                  </label>
                  <input
                    id="rio-dates"
                    type="text"
                    value={whenText}
                    onChange={(e) => setWhenText(e.target.value)}
                    placeholder={t("landing.visit.when_placeholder")}
                    className="mt-2.5 min-h-[46px] w-full border border-[#F4EFE6]/15 bg-[#1B1815] px-3.5 py-2.5 text-base text-[#F4EFE6] placeholder-[#F4EFE6]/35 focus:border-[#E8A838] focus:outline-none sm:text-sm"
                  />
                </div>
              </div>

              {/* Live Message Preview */}
              <div className="mt-6 border border-[#F4EFE6]/12 bg-[#0F0E0D] p-4">
                <p className="font-catalog text-[10px] tracking-[0.18em] text-[#F4EFE6]/50 uppercase">
                  {t("landing.visit.preview_label")}
                </p>
                <p className="mt-2 font-editorial text-[15px] italic leading-relaxed text-[#F4EFE6]/90 sm:text-base">
                  “{generatedMessage}”
                </p>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleOpenInstagram}
                  className="group inline-flex min-h-[52px] flex-1 items-center justify-center gap-2.5 bg-[#D94B2B] px-4 py-3.5 text-center text-xs leading-snug font-semibold tracking-[0.1em] text-[#F4EFE6] uppercase sm:tracking-[0.14em] transition-all hover:bg-[#E85B3A] hover:shadow-[0_14px_34px_-10px_rgba(217,75,43,0.65)] sm:px-6"
                >
                  <Instagram className="h-4 w-4 shrink-0" />
                  <span>{t("landing.visit.btn_instagram")}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <button
                  type="button"
                  onClick={copyMessage}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#F4EFE6]/25 px-5 py-3.5 text-xs font-medium tracking-[0.14em] text-[#F4EFE6] uppercase transition-colors hover:border-[#E8A838] hover:text-[#E8A838] sm:py-4"
                >
                  {copied ? <Check className="h-4 w-4 text-[#4ADE80]" /> : <Copy className="h-4 w-4" />}
                  <span>{t("landing.visit.btn_copy")}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* === EDITORIAL FOOTER === */}
        <footer className="mt-16 border-t border-[#F4EFE6]/12 pt-8 pb-[max(3rem,env(safe-area-inset-bottom))] md:mt-24 md:pt-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center md:gap-8">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <img
                src="/images/bero/logo-caza-do-bero.png"
                alt="Caza do Béro Ateliê"
                className="h-11 w-auto object-contain sm:h-12"
              />
              <div className="sm:border-l sm:border-[#F4EFE6]/15 sm:pl-4">
                <p className="text-sm font-medium text-[#F4EFE6]">Bernardo Araújo dos Santos</p>
                <p className="mt-1 flex items-start gap-1.5 font-catalog text-[11px] leading-snug text-[#F4EFE6]/55">
                  <MapPin className="mt-px h-3 w-3 shrink-0 text-[#D94B2B]" />
                  <span>{t("landing.visit.address_value")}</span>
                </p>
              </div>
            </div>

            <div className="flex w-full flex-wrap items-center gap-x-6 gap-y-1 border-t border-[#F4EFE6]/10 pt-4 font-catalog text-xs tracking-[0.12em] text-[#F4EFE6]/65 uppercase sm:w-auto sm:border-0 sm:pt-0 sm:tracking-[0.14em]">
              <a
                href={BERO_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 transition-colors hover:text-[#E8A838]"
              >
                <Instagram className="h-4 w-4" />
                <span>@{BERO_INSTAGRAM_HANDLE}</span>
              </a>
              <Link
                href="/shop"
                className="inline-flex min-h-[44px] min-w-[48px] items-center px-1 transition-colors hover:text-[#F4EFE6]"
              >
                {t("nav.shop")}
              </Link>
              <span>© {new Date().getFullYear()} BÉRO ARTS</span>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-[#F4EFE6]/40 md:mt-8">
            {t("landing.visit.footer_rights")}
          </p>
        </footer>
      </div>

      {/* Signature 4-Color Brazilian Ribbon at bottom edge */}
      <div className="bero-ribbon h-2 w-full" />
    </section>
  );
}
