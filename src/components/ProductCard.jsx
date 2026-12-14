import { useTranslation } from "react-i18next";
import HoneyJar from "./HoneyJar";
export default function ProductCard({ type, onSelect }) {
  const { t } = useTranslation();
  return (
    <button className={`product-card ${type}`} onClick={() => onSelect(type)}>
      <div className="product-art">
        <span className="product-tag">{t(`products.${type}.tag`)}</span>
        <HoneyJar variant={type} />
        <span className="round-arrow">↗</span>
      </div>
      <div className="product-info">
        <h3>{t(`products.${type}.name`)}</h3>
        <span>{t("weight")}</span>
      </div>
      <p>{t(`products.${type}.notes`)}</p>
    </button>
  );
}
