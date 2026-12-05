import type {FieldValues, Path, UseFormRegister} from "react-hook-form";
import Textarea from "@/shared/components/inputs/Textarea.tsx";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

type TaskDescriptionFieldProps<T extends FieldValues> = {
    register: UseFormRegister<T>;
}
const TaskDescriptionField = <T extends FieldValues>({register}: TaskDescriptionFieldProps<T>) => {
    const {t} = useAppTranslation();
    return (
        <div className={"flex flex-col gap-1.5"}>
            <label className={"text-sm text-text-secondary font-medium"}>
                {t("task.form.description")}
            </label>
            <Textarea {...register("description" as Path<T>)} placeholder={t("task.form.descriptionPlaceholder")}
                      rows={4}/>
        </div>
    );
};

export default TaskDescriptionField;