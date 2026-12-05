import DropdownSelectedItem from "@/shared/components/dropdown/DropdownSelectedItem";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

const HeaderActionDropdownItem = () => {
  const { t, i18n } = useAppTranslation();
  const currentLanguage = i18n.resolvedLanguage?.split("-")[0] ?? "en";

  const handleChangeLanguage = (language: "en" | "vi") => {
    i18n.changeLanguage(language);
  };
  return (
    <>
      <DropdownSelectedItem
        selected={currentLanguage === "en"}
        onClick={() => handleChangeLanguage("en")}
      >
        {t("navigation.languages.english")}
      </DropdownSelectedItem>
      <div className={"my-1 h-px bg-text-primary/30"} />
      <DropdownSelectedItem
        selected={currentLanguage === "vi"}
        onClick={() => handleChangeLanguage("vi")}
      >
        {t("navigation.languages.vietnamese")}
      </DropdownSelectedItem>
    </>
  );
};

export default HeaderActionDropdownItem;
