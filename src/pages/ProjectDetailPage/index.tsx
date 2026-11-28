import { useParams } from "react-router-dom";
import InviteMemberModal from "@/features/member/components/modals/invite-member/InviteMemberModal.tsx";
import {
  useViewProjectMembers,
  useViewProjectUsers,
} from "@/features/member/hooks/useViewProjectUsers.ts";
import ManageMemberModal from "@/features/member/components/modals/manage-members/ManageMemberModal.tsx";
import ProjectHeader from "@/features/project/components/layouts/ProjectHeader.tsx";
import ProjectContent from "@/features/project/components/layouts/ProjectContent.tsx";
import { useMemberStore } from "@/features/member/stores/member.store.ts";
import { useDebounce } from "@/shared/hooks/useDebounce.ts";
import { useMemberFilterStore } from "@/features/member/stores/member-filter.store.ts";
import { useProfile } from "@/features/profile/hooks/useProfile.ts";
import { useViewProjectDetail } from "@/features/project/hooks/useViewProjects";
import ProjectHeaderSkeleton from "@/features/project/components/layouts/ProjectHeaderSkeleton";
import { useMessage } from "@/shared/hooks/useMessage.ts";
import Toast from "@/shared/components/feedback/Toast";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

const ProjectDetailPage = () => {
  const { t } = useAppTranslation();
  const { id } = useParams();
  if (!id) return null;
  const { keyword } = useMemberStore();
  const { search } = useMemberFilterStore();
  const { data: members, isLoading: isMembersLoading } = useViewProjectMembers({
    project_id: id,
    invite_status: "accepted",
    search: search,
  });
  const { data: pendingUsers } = useViewProjectMembers({
    project_id: id,
    invite_status: "pending",
    search: search,
  });
  const debouncedKeyword = useDebounce(keyword, 500);
  const { data: users } = useViewProjectUsers({
    project_id: id,
    search: debouncedKeyword,
  });
  const { data: me } = useProfile();
  const { data: project, isLoading: isProjectLoading } =
    useViewProjectDetail(id);

  const [message, setMessage] = useMessage();
  const isLoading = isMembersLoading || isProjectLoading;

  return (
    <>
      <div className={"flex flex-col gap-4 h-full min-h-0 min-w-0 overflow-hidden"}>
        {isLoading ? (
          <ProjectHeaderSkeleton />
        ) : (
          <ProjectHeader project={project} members={members} />
        )}

        <ProjectContent me={me} users={members} projectId={id} />
        <InviteMemberModal
          me={me}
          projectId={id}
          users={users}
          onMessage={setMessage}
          message={message}
        />
        <ManageMemberModal
          me={me}
          projectId={id}
          members={members}
          pendingUsers={pendingUsers}
          message={message}
          onMessage={setMessage}
        />
      </div>
      {message.errorMessage && (
        <Toast
          variant="error"
          title={t("project.detail.inviteErrorTitle")}
          message={message.errorMessage}
          onClose={() =>
            setMessage((current) => ({ ...current, errorMessage: "" }))
          }
        />
      )}
      {message.successMessage && (
        <Toast
          variant="success"
          title={t("project.detail.inviteSuccessTitle")}
          message={message.successMessage}
          onClose={() =>
            setMessage((current) => ({ ...current, successMessage: "" }))
          }
        />
      )}
    </>
  );
};

export default ProjectDetailPage;
