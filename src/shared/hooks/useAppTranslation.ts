import { useTranslation } from "react-i18next";

export const useAppTranslation = () => {
  const { t, i18n, ready } = useTranslation();
  return { t, i18n, ready };
};
