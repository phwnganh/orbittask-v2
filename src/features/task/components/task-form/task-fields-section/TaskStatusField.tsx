import Badge from "@/shared/components/data-display/Badge.tsx";
import type {Task} from "@/features/task/types/task.type.ts";
import {getTaskStatusHeader} from "@/features/task-board/utils/task-board.util.ts";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

type TaskStatusFieldProps = {
    status: Task["status"];
}
const TaskStatusField = ({status}: TaskStatusFieldProps) => {
    const {t} = useAppTranslation();
    return (
        <div className={"flex items-center gap-5"}>
            <label className={"text-sm text-secondary font-medium"}>{t("task.detail.status")}</label>
            <Badge variant={"info"}>{getTaskStatusHeader(status)}</Badge>
        </div>
    );
};

export default TaskStatusField;