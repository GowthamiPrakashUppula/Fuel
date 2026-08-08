import { useLanguage } from "../i18n/LanguageContext.jsx";

export default function Nav() {
  const { language, t, setLanguage } = useLanguage();

  return (
    <nav className="fn-nav">
      <div className="fn-nav-inner">
        <div className="fn-nav-spacer" />
        <div className="fn-nav-links">
          <a href="#how" className="fn-nav-link">{t("How it works")}</a>
          <a href="#delivery" className="fn-nav-link">{t("Delivery")}</a>
          <button type="button" className="fn-nav-link fn-nav-button">
            {t("Finish onboarding")}
          </button>
        </div>
        <div className="fn-nav-actions">
          <div className="fn-lang-toggle" role="group" aria-label="Language">
            <button
              type="button"
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
              className={`fn-lang-option ${language === "en" ? "fn-lang-option-active" : ""}`}
            >
              En
            </button>
            <button
              type="button"
              onClick={() => setLanguage("fr")}
              aria-pressed={language === "fr"}
              className={`fn-lang-option ${language === "fr" ? "fn-lang-option-active" : ""}`}
            >
              Fr
            </button>
          </div>
          <button type="button" className="fn-menu-button" aria-label="Menu">
            <span className="fn-menu-bar" />
            <span className="fn-menu-bar" />
            <span className="fn-menu-bar" />
          </button>
        </div>
      </div>
    </nav>
  );
}
