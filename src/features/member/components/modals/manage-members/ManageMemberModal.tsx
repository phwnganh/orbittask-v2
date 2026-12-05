import {BaseModal} from "@/shared/components/modal";
import {useMemberStore} from "@/features/member/stores/member.store.ts";
import MemberTabs from "@/features/member/components/uis/member-tabs/MemberTabs.tsx";
import type {Member} from "@/features/member/types/member.type.ts";
import Button from "@/shared/components/button/Button.tsx";
import type {Profile} from "@/features/auth/types/auth.type.ts";
import type { MessageState } from "@/shared/hooks/useMessage";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

type ManageMemberModalProps = {
    projectId: string;
    members?: Member[];
    pendingUsers?: Member[];
    me?: Profile | null;
    message: MessageState;
    onMessage: (message: MessageState) => void;
}
const ManageMemberModal = ({projectId, members, pendingUsers, me, message, onMessage}: ManageMemberModalProps) => {
    const {openManageMember, onCloseManageMemberModal} = useMemberStore()
    const {t} = useAppTranslation();
    return (
        <BaseModal isOpen={openManageMember} onClose={onCloseManageMemberModal}>
            <BaseModal.Content>
                <BaseModal.Header title={t("member.manage.title")} onClose={onCloseManageMemberModal}/>
                <BaseModal.Body className={"max-h-80"}>
                    <MemberTabs me={me} projectId={projectId} members={members} pendingUsers={pendingUsers} message={message} onMessage={onMessage}/>
                </BaseModal.Body>
                <BaseModal.Footer>
                    <Button variant={"secondary"} fullWidth={false} onClick={onCloseManageMemberModal}>{t("common.cancel")}</Button>
                </BaseModal.Footer>
            </BaseModal.Content>
        </BaseModal>
    );
};

export default ManageMemberModal;