import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="container footer">
      <div>
        <Link to="/" className="wordmark">
          asal<span>✳</span>
        </Link>
        <p>{t("footer.tagline")}</p>
      </div>
      <p className="footer-note">{t("footer.note")}</p>
      <div className="footer-links">
        <Link to="/collection">{t("nav.collection")} ↗</Link>
        <Link to="/about">{t("nav.about")} ↗</Link>
        <small>© {new Date().getFullYear()} ASAL</small>
      </div>
    </footer>
  );
}
