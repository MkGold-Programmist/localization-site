import { NavLink, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SelectLang from "../components/SelectLang";
export default function Header() {
  const { t } = useTranslation();
  return (
    <header className="header container">
      <Link className="wordmark" to="/" aria-label={t("brandHome")}>
        asal<span>✳</span>
      </Link>
      <nav aria-label={t("navigation")}>
        <NavLink to="/" end>
          {t("nav.home")}
        </NavLink>
        <NavLink to="/collection">{t("nav.collection")}</NavLink>
        <NavLink to="/about">{t("nav.about")}</NavLink>
      </nav>
      <SelectLang />
    </header>
  );
}
