import {useForm} from "react-hook-form";
import {
    type CreateTaskFormValues,
    createTaskSchema
} from "@/features/task/schemas/task.schema.ts";
import {zodResolver} from "@hookform/resolvers/zod";
import FormModal from "@/shared/components/modal/FormModal.tsx";
import TaskFormFields from "@/features/task/components/task-form/TaskFormFields.tsx";
import type {Task} from "@/features/task/types/task.type.ts";
import type {Member} from "@/features/member/types/member.type.ts";
import {useAddTask} from "@/features/task/hooks/useAddTask.ts";
import {useEffect} from "react";
import {format} from "date-fns";
import type {Profile} from "@/features/auth/types/auth.type.ts";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";
import Toast from "@/shared/components/feedback/Toast";
import {useMessage} from "@/shared/hooks/useMessage.ts";

type AddTaskModalProps = {
    isOpen: boolean;
    onClose: () => void;
    users?: Member[];
    projectId?: string;
    me?: Profile | null;
    status: Task["status"];
}
const AddTaskModal = ({isOpen, onClose, users, projectId, me, status}: AddTaskModalProps) => {
    const {t} = useAppTranslation();
    const [message, setMessage] = useMessage();
    const form = useForm<CreateTaskFormValues>({
        resolver: zodResolver(createTaskSchema),
        defaultValues: {
            title: "",
            description: "",
            assignee_id: me?.id ?? "",
            start_date: new Date(),
            due_date: new Date(),
            priority: "medium",
            project_id: projectId,
            status: status
        },
    })
    useEffect(() => {
        form.setValue("status", status);
    }, [form, status]);

    const {mutate, isPending} = useAddTask()

    const handleSubmit = form.handleSubmit((data) => {
        setMessage({successMessage: "", errorMessage: ""});
        mutate({
            ...data,

            start_date: format(data.start_date, 'yyyy-MM-dd'),
            due_date: format(data.due_date, 'yyyy-MM-dd')
        }, {
            onSuccess: () => {
                setMessage({
                    successMessage: t("task.create.success.message"),
                    errorMessage: ""
                });
                form.reset({
                    title: "",
                    description: "",
                    assignee_id: me?.id ?? "",
                    start_date: new Date(),
                    due_date: new Date(),
                    priority: "medium",
                    project_id: projectId,
                    status: status
                });
                onClose?.()
            },
            onError: () => {
                setMessage({
                    successMessage: "",
                    errorMessage: t("task.create.error.message")
                });
            }
        })
    })
    return (
        <>
            <FormModal isOpen={isOpen} title={t("task.create.title")} onSubmit={handleSubmit} onClose={onClose} isLoading={isPending}>
                <TaskFormFields<CreateTaskFormValues> me={me} register={form.register} control={form.control} errors={form.formState.errors} status={status} users={users}/>
            </FormModal>
            {message.successMessage && (
                <Toast
                    variant="success"
                    title={t("task.create.success.title")}
                    message={message.successMessage}
                    onClose={() => setMessage((current) => ({...current, successMessage: ""}))}
                />
            )}
            {message.errorMessage && (
                <Toast
                    variant="error"
                    title={t("task.create.error.title")}
                    message={message.errorMessage}
                    onClose={() => setMessage((current) => ({...current, errorMessage: ""}))}
                />
            )}
        </>
    );
};

export default AddTaskModal;