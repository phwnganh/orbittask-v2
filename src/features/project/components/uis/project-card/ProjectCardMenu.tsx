import {
    getProjectCardItemMenu,
} from "@/features/project/constants/project-card-item-menu.constant.ts";
import DropdownItem from "@/shared/components/dropdown/DropdownItem.tsx";
import type {Project} from "@/features/project/types/project.type.ts";
import {useProjectStore} from "@/features/project/stores/project.store.ts";
import type {ProjectCardItemMenu} from "@/features/project/types/project-card-item-menu.type.ts";
import {usePinProject} from "@/features/project/hooks/usePinProject.ts";
import {useUnpinProject} from "@/features/project/hooks/useUnpinProject.ts";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

type ProjectCardMenuProps = {
    project: Project;
    onToast: (action: "pin" | "unpin", variant: "success" | "error") => void;
}
const ProjectCardMenu = ({project, onToast}: ProjectCardMenuProps) => {
    const {t} = useAppTranslation();
    const {onOpenEditProjectModal, onOpenDeleteProjectModal} = useProjectStore()
    const {mutate: pinned} = usePinProject({
        onSuccess: () => onToast("pin", "success"),
        onError: () => onToast("pin", "error")
    })
    const {mutate: unpinned} = useUnpinProject({
        onSuccess: () => onToast("unpin", "success"),
        onError: () => onToast("unpin", "error")
    })

    const handleSelectMenuItem = (value: ProjectCardItemMenu) => {
        switch (value){
            case "edit":
                onOpenEditProjectModal(project);
                break;
            case "pin":
                pinned({
                    project: project
                })
                break;
            case "unpin":
                unpinned({
                    project_id: project.id
                })
                break;
            case "delete":
                onOpenDeleteProjectModal(project);
                break;
        }
    }
    return (
        <>
            {getProjectCardItemMenu(project.is_pinned).map((item) => (
                <DropdownItem key={item.value} onClick={() => {
                    handleSelectMenuItem(item.value)
                }}>
                    <span className={"flex items-center w-full"}>
                        {t(item.label)}
                    </span>
                </DropdownItem>
            ))}
        </>
    );
};

export default ProjectCardMenu;