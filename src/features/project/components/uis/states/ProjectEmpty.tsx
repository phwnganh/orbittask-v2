import EmptyState from "@/shared/components/feedback/EmptyState.tsx";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

const ProjectEmpty = () => {
    const {t} = useAppTranslation();
    return (
        <EmptyState title={t("project.empty.title")} description={t("project.empty.description")}/>
    );
};

export default ProjectEmpty;