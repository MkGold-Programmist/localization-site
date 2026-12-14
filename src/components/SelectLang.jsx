import { useTranslation } from "react-i18next";
export default function SelectLang() {
  const { i18n, t } = useTranslation();
  return (
    <div className="language-switch" role="group" aria-label={t("language")}>
      {["tj", "en", "ru"].map((language) => (
        <button
          key={language}
          aria-label={{ tj: "Тоҷикӣ", en: "English", ru: "Русский" }[language]}
          aria-pressed={i18n.resolvedLanguage === language}
          onClick={() => i18n.changeLanguage(language)}
        >
          {language.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
