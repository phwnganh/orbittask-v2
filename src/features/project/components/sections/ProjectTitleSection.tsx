import Button from "@/shared/components/button/Button.tsx";
import {useProjectStore} from "@/features/project/stores/project.store.ts";
import AddProjectModal from "../modals/add-project/AddProjectModal.tsx";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

const ProjectTitleSection = () => {
    const {t} = useAppTranslation();
    const {isAddModalOpen, onOpenAddProjectModal, onCloseAddProjectModal} = useProjectStore()
    return (
        <div className={"flex items-center justify-between"}>
            <h1 className={"font-bold text-2xl text-text-primary"}>{t("navigation.projects")}</h1>
            <Button fullWidth={false} onClick={() =>
            {
                console.log("clicked")
                onOpenAddProjectModal()
            }}>{t("project.create.title")}</Button>
            <AddProjectModal isOpen={isAddModalOpen} onClose={onCloseAddProjectModal}/>
        </div>
    );
};

export default ProjectTitleSection;