import { BaseModal } from "@/shared/components/modal";
import { useTaskDetailStore } from "@/features/task-detail/stores/task-detail.store.ts";
import Button from "@/shared/components/button/Button.tsx";
import TaskDetailInfo from "@/features/task-detail/components/uis/TaskDetailInfo";
import TaskDetailActivity from "@/features/task-detail/components/uis/TaskDetailActivity.tsx";
import { useProfile } from "@/features/profile/hooks/useProfile";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

const TaskDetailModal = () => {
  const {t} = useAppTranslation();
  const { openTaskDetail, onCloseTaskDetail } = useTaskDetailStore();
  const {data: me} = useProfile()
  return (
    <BaseModal
      isOpen={openTaskDetail.isOpen}
      onClose={onCloseTaskDetail}
      maxWidth={"max-w-4xl"}
    >
      <BaseModal.Content
        className={"flex h-[90vh] max-h-[90vh] w-full flex-col overflow-hidden"}
      >
        <BaseModal.Header
          title={openTaskDetail.selectedTask?.title || t("task.detail.viewTitle")}
          onClose={onCloseTaskDetail}
        />
        <BaseModal.Body
          className={
            "grid grid-cols-1 sm:grid-cols-[220px_minmax(0,1fr)] lg:grid-cols-[260px_minmax(0,1fr)] gap-5 sm:gap-6 flex-1 min-h-0 overflow-y-auto sm:overflow-hidden overflow-x-hidden px-4 sm:px-6"
          }
        >
          {openTaskDetail.selectedTask && (
            <>
              <TaskDetailInfo task={openTaskDetail.selectedTask} me={me} />
              <div className={"min-w-0 min-h-0"}>
                <TaskDetailActivity task={openTaskDetail.selectedTask} me={me} />
              </div>
            </>
          )}
        </BaseModal.Body>
        <BaseModal.Footer>
          <Button
            variant={"secondary"}
            fullWidth={false}
            onClick={onCloseTaskDetail}
            className={"w-full sm:w-auto"}
          >
            {t("common.close")}
          </Button>
        </BaseModal.Footer>
      </BaseModal.Content>
    </BaseModal>
  );
};

export default TaskDetailModal;
