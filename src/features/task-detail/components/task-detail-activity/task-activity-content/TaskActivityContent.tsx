import type { Activity } from "@/features/task-detail/types/activity.type";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";
import TaskActivityChanged from "../shared/TaskActivityChanged";

type TaskActivityContentProps = {
  activity: Activity;
};
const TaskActivityContent = ({ activity }: TaskActivityContentProps) => {
  const { t } = useAppTranslation();
  const formatValue = (value?: string) =>
    value?.trim() || t("activity.emptyValue");
  const changes = [
    {
      key: "title",
      label: t("activity.title"),
      oldValue: activity.metadata.old_title,
      newValue: activity.metadata.new_title,
    },
    {
      key: "description",
      label: t("activity.description"),
      oldValue: activity.metadata.old_description,
      newValue: activity.metadata.new_description,
    },
  ].filter(
    (change) =>
      change.oldValue !== null &&
      change.newValue !== null &&
      change.oldValue !== change.newValue,
  );
  return (
    <div className="flex min-w-0 flex-col">
      <p className="mt-1 text-sm text-text-secondary">
        {t("activity.taskUpdated")}
      </p>

      {changes.length > 0 && (
        <div className="mt-3 min-w-0 rounded-xl border border-border-primary bg-bg-secondary p-3 sm:p-4">
          <div className="flex flex-col divide-y divide-border-primary">
            {changes.map((change) => (
              <div key={change.key} className="min-w-0 py-4 first:pt-0 last:pb-0">
                <TaskActivityChanged
                  label={change.label}
                  from={
                    <div className="min-w-0 w-full rounded-lg border border-border-primary bg-bg-primary p-2 md:flex-1">
                      <span
                        className={`block min-w-0 text-sm text-text-secondary whitespace-pre-wrap wrap-anywhere ${
                        change.oldValue?.trim() ? "line-through" : ""
                        }`}
                      >
                        {formatValue(change.oldValue)}
                      </span>
                    </div>
                  }
                  to={
                    <div className="min-w-0 w-full rounded-lg border border-border-primary bg-bg-primary p-2 md:flex-1">
                      <span className="block min-w-0 text-sm text-text-primary whitespace-pre-wrap wrap-anywhere">
                        {formatValue(change.newValue)}
                      </span>
                    </div>
                  }
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskActivityContent;
