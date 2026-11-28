import { useForm } from "react-hook-form";
import {
  type ProjectFormValues,
  projectSchema,
} from "@/features/project/schemas/project.schema.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import ProjectFormFields from "@/features/project/components/project-form/ProjectFormFields.tsx";
import FormModal from "@/shared/components/modal/FormModal.tsx";
import { useCreateProject } from "@/features/project/hooks/useCreateProject.ts";
import { useMessage } from "@/shared/hooks/useMessage";
import Toast from "@/shared/components/feedback/Toast";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

type AddProjectModalProps = {
  isOpen: boolean;
  onClose: () => void;
};
const AddProjectModal = ({ isOpen, onClose }: AddProjectModalProps) => {
  const { t } = useAppTranslation();
  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      title: "",
      description: "",
    },
  });

  const { mutate, isPending } = useCreateProject();
  const [message, setMessage] = useMessage();

  const handleSubmit = form.handleSubmit((data) => {
    setMessage({ successMessage: "", errorMessage: "" });
    mutate(data, {
      onSuccess: () => {
        setMessage({
          successMessage: t("project.create.success.message"),
          errorMessage: "",
        });
        form.reset();
        onClose?.();
      },
      onError: () => {
        setMessage({
          successMessage: "",
          errorMessage: t("project.create.error.message"),
        });
      },
    });
  });
  return (
    <>
      <FormModal
        isOpen={isOpen}
        title={t("project.create.title")}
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
          title={t("project.create.success.title")}
          message={message.successMessage}
          onClose={() =>
            setMessage((current) => ({ ...current, successMessage: "" }))
          }
        />
      )}
      {message.errorMessage && (
        <Toast
          variant="error"
          title={t("project.create.error.title")}
          message={message.errorMessage}
          onClose={() =>
            setMessage((current) => ({ ...current, errorMessage: "" }))
          }
        />
      )}
    </>
  );
};

export default AddProjectModal;
