import {useRemoveTask} from "@/features/task/hooks/useRemoveTask.ts";
import {useTaskStore} from "@/features/task/stores/task.store.ts";
import ConfirmModal from "@/shared/components/modal/ConfirmModal.tsx";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";
import Toast from "@/shared/components/feedback/Toast";
import {useMessage} from "@/shared/hooks/useMessage.ts";

type RemoveTaskModalProps = {
    isOpen: boolean;
    onClose: () => void;
}
const RemoveTaskModal = ({isOpen, onClose}: RemoveTaskModalProps) => {
    const {t} = useAppTranslation()
    const [message, setMessage] = useMessage()
    const {mutate, isPending} = useRemoveTask()
    const {selectedTask} = useTaskStore()
    const handleConfirm = () => {
        if(!selectedTask) return;
        setMessage({successMessage: "", errorMessage: ""})

        mutate({
            task_id: selectedTask.id,
            project_id: selectedTask.project_id
        }, {
            onSuccess: () => {
                setMessage({
                    successMessage: t("task.remove.success.message"),
                    errorMessage: ""
                })
                onClose?.()
            },
            onError: () => {
                setMessage({
                    successMessage: "",
                    errorMessage: t("task.remove.error.message")
                })
            }
        })
    }
    return (
        <>
            <ConfirmModal
                isOpen={isOpen}
                title={t("task.remove.title")}
                description={selectedTask?.title}
                confirmationMessage={t("task.remove.confirmation", {name: selectedTask?.title ?? ""})}
                confirmText={t("task.remove.confirm")}
                cancelText={t("common.cancel")}
                loadingText={t("task.remove.loading")}
                type={"task"}
                onConfirm={handleConfirm}
                onClose={onClose}
                isLoading={isPending}
            />
            {message.successMessage && (
                <Toast
                    variant="success"
                    title={t("task.remove.success.title")}
                    message={message.successMessage}
                    onClose={() => setMessage((current) => ({...current, successMessage: ""}))}
                />
            )}
            {message.errorMessage && (
                <Toast
                    variant="error"
                    title={t("task.remove.error.title")}
                    message={message.errorMessage}
                    onClose={() => setMessage((current) => ({...current, errorMessage: ""}))}
                />
            )}
        </>
    );
};

export default RemoveTaskModal;