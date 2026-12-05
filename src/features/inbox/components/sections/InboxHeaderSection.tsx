import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

const InboxHeaderSection = () => {
    const {t} = useAppTranslation();
    return (
        <div className={"flex items-start justify-between"}>
            <h1 className={"font-bold text-2xl text-text-primary"}>{t("navigation.inbox")}</h1>
        </div>
    );
};

export default InboxHeaderSection;