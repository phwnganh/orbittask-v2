import {type FieldErrors, type UseFormRegister} from "react-hook-form";
import {type ProjectFormValues} from "@/features/project/schemas/project.schema.ts";
import Input from "@/shared/components/inputs/Input.tsx";
import Textarea from "@/shared/components/inputs/Textarea.tsx";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

type ProjectFormProps = {
    register: UseFormRegister<ProjectFormValues>;
    errors: FieldErrors<ProjectFormValues>;
}


const ProjectFormFields = ({register, errors}: ProjectFormProps) => {
    const {t} = useAppTranslation();
    return (
        <div className={"flex flex-col gap-5"}>
            <div className={"flex flex-col gap-1.5"}>
                <label className={"text-sm text-text-secondary font-medium"}>
                    {t("project.form.title")}
                </label>
                <Input {...register("title")} placeholder={t("project.form.titlePlaceholder")}/>
                {errors.title && (
                    <span className={"text-xs text-error"}>
                        {errors.title.message?.startsWith("project.") ? t(errors.title.message) : errors.title.message}
                    </span>
                )}
            </div>

            <div className={"flex flex-col gap-1.5"}>
                <label className={"text-sm text-text-secondary font-medium"}>
                    {t("project.form.description")}
                </label>
                <Textarea {...register("description")} placeholder={t("project.form.descriptionPlaceholder")}
                rows={4}/>
                {errors.description && (
                    <span className={"text-xs text-error"}>{errors.description.message}</span>
                )}
            </div>

        </div>
    );
};

export default ProjectFormFields;