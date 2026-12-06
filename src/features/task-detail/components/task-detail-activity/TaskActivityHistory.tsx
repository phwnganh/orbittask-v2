import type { Activity } from "@/features/task-detail/types/activity.type.ts";
import TaskActivityAssignee from "@/features/task-detail/components/task-detail-activity/task-activity-assignee/TaskActivityAssignee.tsx";
import TaskActivityStatus from "@/features/task-detail/components/task-detail-activity/task-activity-status/TaskActivityStatus.tsx";
import TaskActivityPriority from "@/features/task-detail/components/task-detail-activity/task-activity-status/TaskActivityPriority.tsx";
import TaskActivityDueDate from "@/features/task-detail/components/task-detail-activity/task-activity-duedate/TaskActivityDueDate.tsx";
import type { Task } from "@/features/task/types/task.type.ts";
import type { Profile } from "@/features/auth/types/auth.type";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";
import TaskActivityContent from "./task-activity-content/TaskActivityContent";

type TaskActivityContentProps = {
  activity: Activity;
  task: Task;
  me?: Profile | null;
};
const TaskActivityHistory = ({ activity, me }: TaskActivityContentProps) => {
  const {t} = useAppTranslation();
  switch (activity.action_type) {
    case "task_created":
      return (
        <p className="mt-1 text-sm text-text-secondary">{t("activity.taskCreated")}</p>
      );
    case "status_changed":
      return <TaskActivityStatus activity={activity}/>;
    case "priority_changed":
      return <TaskActivityPriority activity={activity}/>;
    case "due_date_changed":
      return <TaskActivityDueDate activity={activity}/>;
    case "content_changed":
      return (
        <TaskActivityContent activity={activity} />
      );
    case "assignee_changed":
      return <TaskActivityAssignee activity={activity} me={me} />;
  }
};

export default TaskActivityHistory;
