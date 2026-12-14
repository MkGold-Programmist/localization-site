import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import HoneyJar from "../components/HoneyJar";
export default function Home() {
  const { t } = useTranslation();
  return (
    <>
      <section className="hero container">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="tiny-sun">✳</span> {t("hero.eyebrow")}
          </p>
          <h1>
            {t("hero.title")}
            <br />
            <em>{t("hero.accent")}</em>
          </h1>
          <p className="hero-description">{t("hero.description")}</p>
          <Link className="button" to="/collection">
            {t("hero.cta")} <span>↗</span>
          </Link>
          <div className="hero-footnote">
            <span className="line-icon">❋</span>
            <p>
              {t("hero.footnote")}
              <br />
              <strong>{t("hero.footnoteBold")}</strong>
            </p>
          </div>
        </div>
        <div className="hero-art">
          <div className="art-grain" />
          <span className="art-caption">{t("hero.artCaption")}</span>
          <div className="sun-disc" />
          <div className="mountain-layer back" />
          <div className="mountain-layer front" />
          <span className="natural-stamp">
            100%<small>{t("natural")}</small>
            <span>✳</span>
          </span>
          <HoneyJar className="hero-jar" />
          <span className="art-bottom">38° 33′ N &nbsp; 68° 46′ E</span>
          <span className="art-number">№ 01 / 03</span>
        </div>
      </section>
      <div className="values-strip container">
        {["pure", "care", "origin"].map((key, index) => (
          <div key={key}>
            <span>{["✳", "⌁", "△"][index]}</span>
            {t(`values.${key}`)}
          </div>
        ))}
      </div>
      <section className="intro-section container">
        <p className="eyebrow">{t("intro.eyebrow")}</p>
        <div>
          <h2>
            {t("intro.title")} <em>{t("intro.accent")}</em>
          </h2>
          <p>{t("intro.description")}</p>
          <Link className="text-link" to="/about">
            {t("intro.cta")} <span>↗</span>
          </Link>
        </div>
        <span className="botanical" aria-hidden="true">
          ✳
        </span>
      </section>
      <section className="collection-banner container">
        <div>
          <p className="eyebrow">{t("collection.eyebrow")}</p>
          <h2>{t("homeCollection")}</h2>
        </div>
        <Link className="button button-light" to="/collection">
          {t("hero.cta")} <span>↗</span>
        </Link>
      </section>
    </>
  );
}
