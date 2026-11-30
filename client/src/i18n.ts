import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// Import translation files
import en from "./locales/en/translation.json";
import es from "./locales/es/translation.json";
import fr from "./locales/fr/translation.json";
import it from "./locales/it/translation.json";
import ptBR from "./locales/pt-BR/translation.json";

const resources = {
  en: {
    translation: en,
  },
  es: {
    translation: es,
  },
  fr: {
    translation: fr,
  },
  it: {
    translation: it,
  },
  "pt-BR": {
    translation: ptBR,
  },
};

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources,
    lng: "pt-BR", // default language
    fallbackLng: "en", // fallback language if translation not found
    interpolation: {
      escapeValue: false, // react already safes from xss
    },
  });

export default i18n;
