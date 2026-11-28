import Badge from "@/shared/components/data-display/Badge.tsx";
import { getTaskPriorityBadgeVariant } from "@/features/task/utils/task-priority.util.ts";
import type { MyTask } from "@/features/my-tasks/types/my-task.type.ts";
import MarkedDotButton from "@/shared/components/button/MarkedDotButton";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

type TodoTaskCardProps = {
  task: MyTask;
  onComplete: (task: MyTask) => void;
};
const ToDoTaskCard = ({ task, onComplete }: TodoTaskCardProps) => {
  const {t} = useAppTranslation();
  return (
    <div
      className={
        "bg-bg-primary border border-border-primary rounded-2xl p-3 group hover:bg-bg-tertiary transition cursor-pointer"
      }
    >
      <div className={"flex items-start gap-3"}>
        <MarkedDotButton
          className="mt-1 group-hover:border-text-muted"
          onClick={() => onComplete(task)}
        />
        <div className={"flex-1 min-w-0"}>
          <p className={`text-sm sm:text-base font-medium truncate`}>
            {task.title}
          </p>

          <div className={"flex items-center gap-2 mt-2"}>
            <Badge
              size={"sm"}
              className={"capitalize text-[10px] sm:text-xs"}
              variant={getTaskPriorityBadgeVariant(task.priority)}
            >
              {t(`myTasks.priority.${task.priority}`)}
            </Badge>

            <span className={"text-[10px] sm:text-xs text-text-muted"}>
              {task.project_title}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToDoTaskCard;
