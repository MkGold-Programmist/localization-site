import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import HoneyJar from "./HoneyJar";
export default function ProductDialog({ type, onClose }) {
  const dialog = useRef(null);
  const { t } = useTranslation();
  useEffect(() => {
    const element = dialog.current;
    const opener = document.activeElement;
    element.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = previous;
      if (opener instanceof HTMLElement) opener.focus();
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      className="product-dialog"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      aria-labelledby="product-title"
    >
      <button
        className="dialog-close"
        onClick={onClose}
        aria-label={t("close")}
      >
        ×
      </button>
      <div className={`dialog-art ${type}`}>
        <HoneyJar variant={type} />
      </div>
      <div className="dialog-copy">
        <p className="eyebrow">{t(`products.${type}.tag`)}</p>
        <h2 id="product-title">{t(`products.${type}.name`)}</h2>
        <p>{t(`products.${type}.description`)}</p>
        <dl>
          <div>
            <dt>{t("composition")}</dt>
            <dd>{t("pureHoney")}</dd>
          </div>
          <div>
            <dt>{t("netWeight")}</dt>
            <dd>{t("weight")}</dd>
          </div>
        </dl>
        <p className="storage">{t("storage")}</p>
        <button className="button" onClick={onClose}>
          {t("backCollection")} <span>↗</span>
        </button>
      </div>
    </dialog>
  );
}
