import { useState } from "react";
import { useTranslation } from "react-i18next";
import ProductCard from "../components/ProductCard";
import ProductDialog from "../components/ProductDialog";
const varieties = ["mountain", "flower", "forest"];
export default function Collection() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const products =
    filter === "all" ? varieties : varieties.filter((type) => type === filter);
  return (
    <section className="container collection-page">
      <div className="page-heading">
        <p className="eyebrow">{t("collection.eyebrow")}</p>
        <h1>
          {t("collection.title")} <em>{t("collection.accent")}</em>
        </h1>
        <p>{t("collection.description")}</p>
      </div>
      <div className="filter-bar">
        <div
          className="filters"
          role="group"
          aria-label={t("collection.filterLabel")}
        >
          {["all", ...varieties].map((type) => (
            <button
              key={type}
              aria-pressed={filter === type}
              onClick={() => setFilter(type)}
            >
              {t(`filters.${type}`)}
            </button>
          ))}
        </div>
        <span className="result-count" aria-live="polite">
          {t("collection.count", { count: products.length })}
        </span>
      </div>
      <div className="product-grid">
        {products.map((type) => (
          <ProductCard key={type} type={type} onSelect={setSelected} />
        ))}
      </div>
      <div className="collection-note">
        <span>✳</span>
        <div>
          <h3>{t("collection.noteTitle")}</h3>
          <p>{t("collection.note")}</p>
        </div>
      </div>
      {selected && (
        <ProductDialog type={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
