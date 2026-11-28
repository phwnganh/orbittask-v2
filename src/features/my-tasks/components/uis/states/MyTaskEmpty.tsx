import EmptyState from "@/shared/components/feedback/EmptyState.tsx";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

const MyTaskEmpty = () => {
    const {t} = useAppTranslation();
    return (
        <EmptyState title={t("myTasks.empty.title")} description={t("myTasks.empty.description")}/>
    );
};

export default MyTaskEmpty;