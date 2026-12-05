import type {TaskStatus} from "@/features/task/types/task.type.ts";
import i18n from "@/shared/libs/i18n/i18n";

export const getTaskActivityStatusDisplayed = (status: TaskStatus) => {
    switch (status) {
        case "todo":
            return i18n.t("task.status.todo");
        case "in_progress":
            return i18n.t("task.status.inProgress");
        case "completed":
            return i18n.t("task.status.completed");
    }
}