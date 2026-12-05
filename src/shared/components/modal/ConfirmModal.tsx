import {BaseModal} from "@/shared/components/modal/index.tsx";
import Button from "../button/Button.tsx";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

type ConfirmModalProps = {
    isOpen: boolean;
    title: string;
    type: "project" | "task" | "comment";
    description?: string;
    confirmationMessage?: string;
    confirmText?: string;
    cancelText?: string;
    loadingText?: string;
    onConfirm: () => void;
    onClose: () => void;
    isLoading: boolean;
}

const typeLabel = {
    project: "project",
    task: "task",
    comment: "comment",
} as const;

const ConfirmModal = ({isOpen, title, description, confirmationMessage, type = "project", confirmText, cancelText, loadingText, onConfirm, onClose, isLoading}: ConfirmModalProps) => {
    const {t} = useAppTranslation();
    const resolvedConfirmText = confirmText ?? t("common.confirm");
    const resolvedCancelText = cancelText ?? t("common.cancel");
    const resolvedLoadingText = loadingText ?? `${resolvedConfirmText}...`;
    return (
        <BaseModal isOpen={isOpen} onClose={onClose}>
            <BaseModal.Content>
                <BaseModal.Header title={title} onClose={onClose}/>
                <BaseModal.Body>
                    <p className="text-sm text-text-secondary">
                        {confirmationMessage ?? (
                            <>
                                {t("common.confirmDelete", {name: description ?? "", type: t(`common.types.${typeLabel[type]}`)})}
                            </>
                        )}
                    </p>
                </BaseModal.Body>
                <BaseModal.Footer>
                    <Button variant={"secondary"} fullWidth={false} onClick={onClose}>{resolvedCancelText}</Button>
                    <Button fullWidth={false} onClick={onConfirm} className={"text-error"} disabled={isLoading}>{isLoading ? resolvedLoadingText : resolvedConfirmText}</Button>
                </BaseModal.Footer>
            </BaseModal.Content>

        </BaseModal>
    );
};

export default ConfirmModal;