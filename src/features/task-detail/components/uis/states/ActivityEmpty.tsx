import EmptyState from "@/shared/components/feedback/EmptyState.tsx";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

const ActivityEmpty = () => {
    const {t} = useAppTranslation();
    return (
        <EmptyState title={t("activity.empty.title")} description={t("activity.empty.description")}/>
    );
};

export default ActivityEmpty;