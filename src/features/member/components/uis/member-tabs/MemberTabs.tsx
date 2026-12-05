import Tabs from "@/shared/components/tabs/Tabs.tsx";
import TabsTrigger from "@/shared/components/tabs/TabsTrigger.tsx";
import TabsList from "@/shared/components/tabs/TabsList.tsx";
import type { Member } from "@/features/member/types/member.type.ts";
import TabsContent from "@/shared/components/tabs/TabsContent.tsx";
import MemberList from "@/features/member/components/uis/member-list/MemberList.tsx";
import Button from "@/shared/components/button/Button.tsx";
import MemberEmpty from "@/features/member/components/uis/states/MemberEmpty.tsx";
import MembersSearch from "@/features/member/components/uis/search/MembersSearch.tsx";
import { useRemoveMemberFromProject } from "@/features/member/hooks/useRemoveMemberFromProject.ts";
import { useRevokeInvitation } from "@/features/member/hooks/useRevokeInvitation.ts";
import type { Profile } from "@/features/auth/types/auth.type.ts";
import type { MessageState } from "@/shared/hooks/useMessage";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

type MemberTabsProps = {
  projectId: string;
  members?: Member[];
  pendingUsers?: Member[];
  me?: Profile | null;
  message: MessageState;
  onMessage: (message: MessageState) => void;
};
const MemberTabs = ({
  projectId,
  members,
  pendingUsers,
  me,
  onMessage,
}: MemberTabsProps) => {
  const { t } = useAppTranslation();
  const { mutate: removeMember } = useRemoveMemberFromProject();
  const { mutate: removePendingUser } = useRevokeInvitation();
  const currentUser = members?.find((member) => member.user_id === me?.id);
  const isOwner = currentUser?.role === "owner";
  const handleRemoveMemberFromProject = async (
    project_id: string,
    member_id: string,
  ) => {
    removeMember({
      project_id: project_id,
      member_id: member_id,
    });
  };

  const handleRemovePendingUser = async (
    project_id: string,
    user_id: string,
  ) => {
    removePendingUser({
      project_id: project_id,
      user_id: user_id,
    });
  };

  const handleResendInvitation = async () => {
    onMessage({
      errorMessage: "",
      successMessage: t("member.manage.resend.success"),
    });
  };
  return (
    <Tabs defaultValue={"member"}>
      <TabsList>
        <TabsTrigger value={"member"}>{t("member.manage.tabs.members")}</TabsTrigger>
        <TabsTrigger value={"pending"}>{t("member.manage.tabs.pending")}</TabsTrigger>
      </TabsList>

      <div className={"mt-3"}>
        <MembersSearch />
      </div>
      <div className={"min-h-48 mt-3"}>
        <TabsContent value={"member"}>
          {members && members?.length > 0 ? (
            <div className={"h-48 overflow-y-auto"}>
              <p className={"text-sm text-text-secondary mb-3"}>
                {t("member.manage.memberCount", { count: members?.length ?? 0 })}
              </p>
              <MemberList
                me={me}
                showRole
                users={members}
                renderAction={(user) => (
                  <>
                    {isOwner && user.role !== "owner" && (
                      <Button
                        variant={"tertiary"}
                        fullWidth={false}
                        size={"md"}
                        onClick={() =>
                          handleRemoveMemberFromProject(projectId, user.user_id)
                        }
                      >
                        {t("member.manage.remove")}
                      </Button>
                    )}
                  </>
                )}
              />
            </div>
          ) : (
            <div className={"h-48"}>
              <MemberEmpty />
            </div>
          )}
        </TabsContent>

        <TabsContent value={"pending"}>
          {pendingUsers && pendingUsers?.length > 0 ? (
            <div className={"h-48 overflow-y-auto"}>
              <p className={"text-sm text-text-secondary mb-3"}>
                {t("member.manage.pendingCount", { count: pendingUsers?.length ?? 0 })}
              </p>
              <MemberList
                users={pendingUsers}
                renderAction={(pendingUsers) => (
                  <>
                    {isOwner && pendingUsers.role !== "owner" && (
                      <div className={"flex items-center gap-3"}>
                        <Button
                          variant={"tertiary"}
                          fullWidth={false}
                          size={"md"}
                          onClick={handleResendInvitation}
                        >
                          {t("member.manage.resend.action")}
                        </Button>
                        <Button
                          variant={"tertiary"}
                          fullWidth={false}
                          size={"md"}
                          onClick={() =>
                            handleRemovePendingUser(
                              projectId,
                              pendingUsers.user_id,
                            )
                          }
                        >
                          {t("member.manage.revoke")}
                        </Button>
                      </div>
                    )}
                  </>
                )}
              />
            </div>
          ) : (
            <div className={"h-48"}>
              <MemberEmpty />
            </div>
          )}
        </TabsContent>
      </div>
    </Tabs>
  );
};

export default MemberTabs;
