import { useTranslation } from "react-i18next";

interface LanguageFlagsProps {
  variant?: "dark" | "light";
  compact?: boolean;
  mobileBar?: boolean;
}

const LANGUAGES = [
  { code: "pt-BR", key: "pt_br", short: "PT" },
  { code: "en", key: "en", short: "EN" },
  { code: "es", key: "es", short: "ES" },
  { code: "fr", key: "fr", short: "FR" },
  { code: "it", key: "it", short: "IT" },
] as const;

function FlagIcon({ code }: { code: (typeof LANGUAGES)[number]["code"] }) {
  switch (code) {
    case "pt-BR":
      return (
        <svg viewBox="0 0 28 20" className="h-full w-full object-cover" aria-hidden="true">
          <rect width="28" height="20" fill="#009B3A" />
          <polygon points="14,2.2 25.4,10 14,17.8 2.6,10" fill="#FEDF00" />
          <circle cx="14" cy="10" r="4.6" fill="#002776" />
          <path
            d="M9.6 9.3 C12.4 8.2, 15.8 8.7, 18.5 10.6"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.05"
            strokeLinecap="round"
          />
          <circle cx="12.2" cy="11.8" r="0.35" fill="#FFFFFF" />
          <circle cx="14.1" cy="12.4" r="0.4" fill="#FFFFFF" />
          <circle cx="15.7" cy="11.7" r="0.35" fill="#FFFFFF" />
          <circle cx="14.9" cy="8.1" r="0.35" fill="#FFFFFF" />
        </svg>
      );
    case "en":
      return (
        <svg viewBox="0 0 28 20" className="h-full w-full object-cover" aria-hidden="true">
          <rect width="28" height="20" fill="#FFFFFF" />
          <rect y="0" width="28" height="1.54" fill="#B22234" />
          <rect y="3.08" width="28" height="1.54" fill="#B22234" />
          <rect y="6.16" width="28" height="1.54" fill="#B22234" />
          <rect y="9.24" width="28" height="1.54" fill="#B22234" />
          <rect y="12.32" width="28" height="1.54" fill="#B22234" />
          <rect y="15.4" width="28" height="1.54" fill="#B22234" />
          <rect y="18.46" width="28" height="1.54" fill="#B22234" />
          <rect width="12.2" height="10.78" fill="#3C3B6E" />
          <g fill="#FFFFFF">
            <circle cx="2.1" cy="2" r="0.55" />
            <circle cx="4.8" cy="2" r="0.55" />
            <circle cx="7.5" cy="2" r="0.55" />
            <circle cx="10.2" cy="2" r="0.55" />
            <circle cx="3.45" cy="4.1" r="0.55" />
            <circle cx="6.15" cy="4.1" r="0.55" />
            <circle cx="8.85" cy="4.1" r="0.55" />
            <circle cx="2.1" cy="6.2" r="0.55" />
            <circle cx="4.8" cy="6.2" r="0.55" />
            <circle cx="7.5" cy="6.2" r="0.55" />
            <circle cx="10.2" cy="6.2" r="0.55" />
            <circle cx="3.45" cy="8.4" r="0.55" />
            <circle cx="6.15" cy="8.4" r="0.55" />
            <circle cx="8.85" cy="8.4" r="0.55" />
          </g>
        </svg>
      );
    case "es":
      return (
        <svg viewBox="0 0 28 20" className="h-full w-full object-cover" aria-hidden="true">
          <rect width="28" height="20" fill="#AA151B" />
          <rect y="5" width="28" height="10" fill="#F1BF00" />
          <rect x="6.2" y="7.2" width="3.4" height="5.4" rx="0.8" fill="#AA151B" />
          <rect x="7" y="8" width="1.8" height="2" fill="#F1BF00" />
          <circle cx="7.9" cy="6.7" r="0.9" fill="#AA151B" />
        </svg>
      );
    case "fr":
      return (
        <svg viewBox="0 0 28 20" className="h-full w-full object-cover" aria-hidden="true">
          <rect width="9.34" height="20" fill="#002395" />
          <rect x="9.34" width="9.32" height="20" fill="#FFFFFF" />
          <rect x="18.66" width="9.34" height="20" fill="#ED2939" />
        </svg>
      );
    case "it":
      return (
        <svg viewBox="0 0 28 20" className="h-full w-full object-cover" aria-hidden="true">
          <rect width="9.34" height="20" fill="#009246" />
          <rect x="9.34" width="9.32" height="20" fill="#FFFFFF" />
          <rect x="18.66" width="9.34" height="20" fill="#CE2B37" />
        </svg>
      );
  }
}

export default function LanguageFlags({
  variant = "dark",
  compact = false,
  mobileBar = false,
}: LanguageFlagsProps) {
  const { t, i18n } = useTranslation();

  return (
    <div
      className={`inline-flex items-center border ${
        mobileBar ? "h-10 gap-0.5 px-1" : "gap-1.5 p-1"
      } ${
        variant === "dark"
          ? "border-[#F4EFE6]/18 bg-[#11100E]/72 backdrop-blur-md"
          : "border-[#161412]/15 bg-[#FAF7F2]"
      }`}
      role="group"
      aria-label={t("change_language")}
    >
      {LANGUAGES.map((lng) => {
        const active = i18n.language === lng.code;
        const label = t(`lang.${lng.key}`);
        return (
          <button
            key={lng.code}
            type="button"
            onClick={() => i18n.changeLanguage(lng.code)}
            title={label}
            aria-label={label}
            aria-pressed={active}
            className={`relative flex items-center justify-center transition-all duration-200 ${
              mobileBar ? "h-8 w-[26px]" : ""
            }`}
          >
            <span
              className={`block overflow-hidden transition-all duration-200 ${
                mobileBar
                  ? "h-[14px] w-[20px]"
                  : compact
                    ? "h-4 w-6"
                    : "h-[18px] w-[26px]"
              } ${
                active
                  ? "scale-105 opacity-100 ring-2 ring-[#E8A838] ring-offset-1 ring-offset-[#11100E]"
                  : "opacity-65 hover:scale-105 hover:opacity-100"
              }`}
            >
              <FlagIcon code={lng.code} />
            </span>
          </button>
        );
      })}
    </div>
  );
}
