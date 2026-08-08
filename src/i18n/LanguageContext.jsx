import { createContext, useContext, useState } from "react";
import { translations } from "./translations.js";

/**
 * Same pattern as OnboardingFlow.jsx's language toggle, just shared across
 * the landing page's components via context: `language` defaults to "en",
 * and `t(text)` looks up the French string only when `language === "fr"`.
 */
const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("en");

  const t = (text) => {
    if (!text) return text;
    if (language === "fr") return translations[text] ?? text;
    return text;
  };

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "fr" : "en"));
  };

  return (
    <LanguageContext.Provider
      value={{ language, t, toggleLanguage, setLanguage }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
