import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import vi from "./locales/vi.json";

const defaultLanguage = "en";
const resources = {
  en: { translation: en },
  vi: { translation: vi },
};

void i18n.use(initReactI18next).init({
  resources,
  lng: defaultLanguage,
  fallbackLng: defaultLanguage,
  supportedLngs: ["en", "vi"],
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
