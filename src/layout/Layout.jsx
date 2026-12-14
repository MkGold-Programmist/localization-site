import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "./Header";
import Footer from "./Footer";
export default function Layout() {
  const { pathname } = useLocation();
  const { t, i18n } = useTranslation();
  useEffect(() => {
    // TJ is the requested UI label; tg is the standard HTML language code.
    document.documentElement.lang =
      i18n.resolvedLanguage === "tj" ? "tg" : i18n.resolvedLanguage;
    const page =
      pathname === "/collection"
        ? "collection"
        : pathname === "/about"
          ? "about"
          : "home";
    document.title = `${t(`nav.${page}`)} — ASAL`;
  }, [pathname, t, i18n.resolvedLanguage]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <>
      <a className="skip-link" href="#main">
        {t("skip")}
      </a>
      <div className="announcement">
        {t("announcement")} <span>✳</span> {t("origin")}
      </div>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
