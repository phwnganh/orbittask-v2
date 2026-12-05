import ConfirmModal from "@/shared/components/modal/ConfirmModal.tsx";
import { useDeleteProject } from "@/features/project/hooks/useDeleteProject.ts";
import { useProjectStore } from "@/features/project/stores/project.store.ts";
import { useMessage } from "@/shared/hooks/useMessage";
import Toast from "@/shared/components/feedback/Toast";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

type DeleteProjectModalProps = {
  isOpen: boolean;
  onClose: () => void;
};
const DeleteProjectModal = ({ isOpen, onClose }: DeleteProjectModalProps) => {
  const { mutate, isPending } = useDeleteProject();
  const { selectedProject } = useProjectStore();
  const [message, setMessage] = useMessage();
  const { t } = useAppTranslation();

  const handleConfirm = () => {
    if (!selectedProject) return;
    setMessage({ successMessage: "", errorMessage: "" });
    mutate(
      {
        projectId: selectedProject.id,
      },
      {
        onSuccess: () => {
          setMessage({
            successMessage: t("project.delete.success.message"),
            errorMessage: "",
          });
          onClose?.();
        },
        onError: () => {
          setMessage({
            successMessage: "",
            errorMessage: t("project.delete.error.message"),
          });
        },
      },
    );
  };
  return (
    <>
      <ConfirmModal
        isOpen={isOpen}
        onClose={onClose}
        title={t("project.delete.title")}
        description={selectedProject?.title}
        confirmationMessage={t("project.delete.confirmation", {
          name: selectedProject?.title ?? "",
        })}
        confirmText={t("common.delete")}
        cancelText={t("common.cancel")}
        loadingText={t("project.delete.loading")}
        onConfirm={handleConfirm}
        type={"project"}
        isLoading={isPending}
      />
      {message.successMessage && (
        <Toast
          variant="success"
          title={t("project.delete.success.title")}
          message={message.successMessage}
          onClose={() =>
            setMessage((current) => ({ ...current, successMessage: "" }))
          }
        />
      )}
      {message.errorMessage && (
        <Toast
          variant="error"
          title={t("project.delete.error.title")}
          message={message.errorMessage}
          onClose={() =>
            setMessage((current) => ({ ...current, errorMessage: "" }))
          }
        />
      )}
    </>
  );
};

export default DeleteProjectModal;
