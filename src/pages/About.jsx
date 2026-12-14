import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
export default function About() {
  const { t } = useTranslation();
  return (
    <div className="container about-page">
      <div className="page-heading">
        <p className="eyebrow">{t("about.eyebrow")}</p>
        <h1>
          {t("about.title")}
          <br />
          <em>{t("about.accent")}</em>
        </h1>
      </div>
      <section className="about-story">
        <div className="landscape">
          <div className="landscape-sun" />
          <div className="ridge ridge-one" />
          <div className="ridge ridge-two" />
          <div className="ridge ridge-three" />
          <span className="landscape-label">
            {t("origin")}
            <br />
            38° 33′ N &nbsp; 68° 46′ E
          </span>
          <span className="landscape-star">✳</span>
        </div>
        <div className="story-copy">
          <p className="eyebrow">01 — {t("about.chapter")}</p>
          <h2>{t("about.storyTitle")}</h2>
          <p>{t("about.storyOne")}</p>
          <p>{t("about.storyTwo")}</p>
          <span className="signature">asal.</span>
          <p className="signature-caption">{t("about.signature")}</p>
        </div>
      </section>
      <section className="principles">
        {["nature", "time", "honesty"].map((key, index) => (
          <article key={key}>
            <span className="principle-number">0{index + 1}</span>
            <h3>{t(`about.${key}Title`)}</h3>
            <p>{t(`about.${key}Text`)}</p>
          </article>
        ))}
      </section>
      <div className="about-end">
        <h2>{t("about.end")}</h2>
        <Link className="button" to="/collection">
          {t("hero.cta")} <span>↗</span>
        </Link>
      </div>
    </div>
  );
}
