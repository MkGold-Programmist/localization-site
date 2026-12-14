import i18next from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import ru from "../public/locales/ru/translation.json";
import en from "../public/locales/en/translation.json";
import tj from "../public/locales/tj/translation.json";
i18next
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      ru: { translation: ru },
      en: { translation: en },
      tj: { translation: tj },
    },
    supportedLngs: ["ru", "en", "tj"],
    fallbackLng: "ru",
    detection: {
      order: ["localStorage"],
      lookupLocalStorage: "asal-language",
      caches: ["localStorage"],
    },
    interpolation: { escapeValue: false },
  });
export default i18next;
