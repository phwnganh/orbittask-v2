import ProjectCard from "../uis/project-card/ProjectCard.tsx";
import EditProjectModal from "../modals/edit-project/EditProjectModal.tsx";
import DeleteProjectModal from "../modals/delete-project/DeleteProjectModal.tsx";
import { useProjectStore } from "@/features/project/stores/project.store.ts";
import type { ProjectResponse } from "@/features/project/types/project.type.ts";
import ProjectEmpty from "../uis/states/ProjectEmpty.tsx";
import ProjectCardSkeleton from "../uis/project-card/ProjectCardSkeleton.tsx";
import { useState } from "react";
import Toast from "@/shared/components/feedback/Toast.tsx";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

const ProjectCardsSection = ({
  projects,
  isLoading,
}: {
  projects?: ProjectResponse;
  isLoading?: boolean;
}) => {
  const {
    isEditModalOpen,
    isDeleteModalOpen,
    onCloseEditProjectModal,
    onCloseDeleteProjectModal,
  } = useProjectStore();
  const [toast, setToast] = useState<{
    action: "pin" | "unpin";
    variant: "success" | "error";
  } | null>(null);
  const { t } = useAppTranslation();

  if (isLoading) {
    return (
      <div className={"grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"}>
        {Array.from({ length: 6 }).map((_, index) => (
          <ProjectCardSkeleton key={index} />
        ))}
      </div>
    );
  }
  return (
    <>
      {projects?.data && projects?.data.length > 0 ? (
        <div
          className={
            "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 items-start"
          }
        >
          {projects?.data.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onToast={(action, variant) => setToast({ action, variant })}
            />
          ))}
        </div>
      ) : (
        <div className={"h-full"}>
          <ProjectEmpty />
        </div>
      )}

      <EditProjectModal
        isOpen={isEditModalOpen}
        onClose={onCloseEditProjectModal}
      />
      <DeleteProjectModal
        isOpen={isDeleteModalOpen}
        onClose={onCloseDeleteProjectModal}
      />
      {toast && (
        <Toast
          variant={toast.variant}
          title={t(`project.${toast.action}.${toast.variant}.title`)}
          message={t(`project.${toast.action}.${toast.variant}.message`)}
          onClose={() => setToast(null)}
        />
      )}
    </>
  );
};

export default ProjectCardsSection;
