import { BaseModal } from "@/shared/components/modal";
import { useMemberStore } from "@/features/member/stores/member.store.ts";
import SearchSelect from "@/shared/components/inputs/base-select/search-select/SearchSelect.tsx";
import Avatar from "@/shared/components/avatar/Avatar.tsx";
import { getInviteStatusLabel } from "@/features/member/utils/member.util.ts";
import Button from "@/shared/components/button/Button.tsx";
import { useInviteMember } from "@/features/member/hooks/useInviteMember.ts";
import MemberList from "@/features/member/components/uis/member-list/MemberList.tsx";
import UserEmpty from "@/features/member/components/uis/states/UserEmpty.tsx";
import type { MemberResponse } from "@/features/member/types/member.type.ts";
import type { Profile } from "@/features/auth/types/auth.type.ts";
import { getUserDisplayName } from "@/features/task-detail/utils/task-activity-user-display.util";
import type { MessageState } from "@/shared/hooks/useMessage";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

type InviteMemberModalProps = {
  projectId: string;
  users?: MemberResponse[];
  me?: Profile | null;
  onMessage: (message: MessageState) => void;
  message: MessageState;
};
const InviteMemberModal = ({
  projectId,
  users,
  me,
  onMessage,
}: InviteMemberModalProps) => {
  const { t } = useAppTranslation();
  const {
    keyword,
    selectedUsers,
    setKeyword,
    addSelectedUsers,
    removeSelectUsers,
    openInviteMember,
    onCloseInviteMemberModal,
    clearSelectedUsers,
  } = useMemberStore();
  const { mutate, isPending } = useInviteMember();
  const handleInviteMembers = () => {
    onMessage({ errorMessage: "", successMessage: "" });
    mutate(
      {
        project_id: projectId,
        user_ids: selectedUsers.map((user) => user.user_id),
      },
      {
        onSuccess: () => {
          onMessage({ errorMessage: "", successMessage: t("member.invite.success.message") });
          clearSelectedUsers();
          onCloseInviteMemberModal();
        },
        onError: () => {
          onMessage({ errorMessage: t("member.invite.error.message"), successMessage: "" });
        },
      },
    );
  };

  const handleCloseInviteMemberModal = () => {
    clearSelectedUsers();
    onCloseInviteMemberModal();
  };
  return (
    <BaseModal isOpen={openInviteMember} onClose={handleCloseInviteMemberModal}>
      <BaseModal.Content>
        <BaseModal.Header
          title={t("member.invite.title")}
          onClose={handleCloseInviteMemberModal}
        />
        <BaseModal.Body className={"max-h-80"}>
          <SearchSelect
            selected={selectedUsers}
            keyword={keyword}
            onSelected={addSelectedUsers}
            onSearch={setKeyword}
            items={users ?? []}
            isDisabled={(user) =>
              user.invite_status === "pending" ||
              user.invite_status === "accepted"
            }
            renderItem={(user, isDisabled) => (
              <div className={"flex items-center gap-3"}>
                <Avatar avatarUrl={user.avatar_url} size={"sm"} />
                <div>
                  <p className={"text-text-primary"}>
                    {getUserDisplayName(
                      {
                        id: user.user_id,
                        first_name: user.first_name,
                        last_name: user.last_name,
                      },
                      me?.id,
                    )}
                  </p>
                  <p
                    className={`text-sm ${isDisabled ? "text-text-secondary" : "text-text-muted group-hover:text-text-primary"}`}
                  >
                    {user.email}
                  </p>
                  <p
                    className={`text-sm font-medium ${user.invite_status === "accepted" ? "text-success" : user.invite_status === "pending" ? "text-warning" : "text-text-muted group-hover:text-text-primary"}`}
                  >
                    {getInviteStatusLabel(user.invite_status, t)}
                  </p>
                </div>
              </div>
            )}
            getKey={(user) => user.user_id}
          />

          <div className={"min-h-48 mt-4"}>
            {selectedUsers.length > 0 ? (
              <div className={"h-48 overflow-y-auto scrollbar-custom"}>
                <MemberList
                  users={selectedUsers}
                  renderAction={(user) => (
                    <Button
                      variant={"secondary"}
                      fullWidth={false}
                      size={"md"}
                      onClick={() => removeSelectUsers(user.user_id)}
                    >
                      {t("member.invite.remove")}
                    </Button>
                  )}
                />
              </div>
            ) : (
              <div className={"h-48"}>
                <UserEmpty />
              </div>
            )}
          </div>
        </BaseModal.Body>
        <BaseModal.Footer>
          <Button
            variant={"secondary"}
            fullWidth={false}
            onClick={handleCloseInviteMemberModal}
          >
            {t("common.cancel")}
          </Button>
          <Button
            type={"button"}
            fullWidth={false}
            onClick={handleInviteMembers}
            disabled={selectedUsers.length === 0 || isPending}
          >
            {isPending ? t("member.invite.loading") : t("member.invite.action")}
          </Button>
        </BaseModal.Footer>
      </BaseModal.Content>
    </BaseModal>
  );
};

export default InviteMemberModal;
