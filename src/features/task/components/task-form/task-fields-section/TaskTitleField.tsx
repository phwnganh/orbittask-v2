import Input from "@/shared/components/inputs/Input.tsx";
import type {FieldErrors, FieldValues, Path, UseFormRegister} from "react-hook-form";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";
type TaskTitleFieldProps<T extends FieldValues> = {
    register: UseFormRegister<T>;
    errors: FieldErrors<T>;
}
const TaskTitleField = <T extends FieldValues>({register, errors}: TaskTitleFieldProps<T>) => {
    const {t} = useAppTranslation();
    return (
        <div className={"flex flex-col gap-1.5"}>
            <label className={"text-sm text-text-secondary font-medium"}>
                {t("task.form.title")}
            </label>
            <Input {...register("title" as Path<T>)} placeholder={t("task.form.titlePlaceholder")} />
            {errors.title && (
                <span className={"text-xs text-error"}>
                    {String(errors.title.message).startsWith("task.") ? t(String(errors.title.message)) : String(errors.title.message)}
                </span>
            )}
        </div>
    );
};

export default TaskTitleField;