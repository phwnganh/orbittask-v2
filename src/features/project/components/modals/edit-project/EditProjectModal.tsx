import { useForm } from "react-hook-form";
import {
  type ProjectFormValues,
  projectSchema,
} from "@/features/project/schemas/project.schema.ts";
import FormModal from "@/shared/components/modal/FormModal.tsx";
import ProjectFormFields from "@/features/project/components/project-form/ProjectFormFields.tsx";
import { useProjectStore } from "@/features/project/stores/project.store.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import { useUpdateProject } from "@/features/project/hooks/useUpdateProject.ts";
import { useEffect } from "react";
import { useMessage } from "@/shared/hooks/useMessage";
import Toast from "@/shared/components/feedback/Toast";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

type EditProjectModalProps = {
  isOpen: boolean;
  onClose: () => void;
};
const EditProjectModal = ({ isOpen, onClose }: EditProjectModalProps) => {
  const { t } = useAppTranslation();
  const { selectedProject } = useProjectStore();
  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      title: "",
      description: "",
    },
  });
  const [message, setMessage] = useMessage();
  const { reset } = form;

  useEffect(() => {
    if (isOpen && selectedProject) {
      reset({
        title: selectedProject.title,
        description: selectedProject.description,
      });
    }
  }, [isOpen, selectedProject, reset]);

  const { mutate, isPending } = useUpdateProject();
  const handleSubmit = form.handleSubmit((data) => {
    if (!selectedProject) return;
    setMessage({ successMessage: "", errorMessage: "" });

    mutate(
      {
        projectId: selectedProject.id,
        payload: data,
      },
      {
        onSuccess: () => {
          setMessage({
            successMessage: t("project.edit.success.message"),
            errorMessage: "",
          });
          form.reset();
          onClose?.();
        },
        onError: () => {
          setMessage({
            successMessage: "",
            errorMessage: t("project.edit.error.message"),
          });
        },
      },
    );
  });
  return (
    <>
      <FormModal
        isOpen={isOpen}
        title={t("project.edit.title")}
        onSubmit={handleSubmit}
        onClose={onClose}
        isLoading={isPending}
      >
        <ProjectFormFields
          register={form.register}
          errors={form.formState.errors}
        />
      </FormModal>
      {message.successMessage && (
        <Toast
          variant="success"
          title={t("project.edit.success.title")}
          message={message.successMessage}
          onClose={() =>
            setMessage((current) => ({ ...current, successMessage: "" }))
          }
        />
      )}
      {message.errorMessage && (
        <Toast
          variant="error"
          title={t("project.edit.error.title")}
          message={message.errorMessage}
          onClose={() =>
            setMessage((current) => ({ ...current, errorMessage: "" }))
          }
        />
      )}
    </>
  );
};

export default EditProjectModal;
