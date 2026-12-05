import EmptyState from "@/shared/components/feedback/EmptyState.tsx";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

const TaskEmpty = () => {
    const {t} = useAppTranslation();
    return (
        <EmptyState title={t("task.empty.title")} description={t("task.empty.description")}/>
    );
};

export default TaskEmpty;