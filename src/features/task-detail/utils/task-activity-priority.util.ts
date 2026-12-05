import type {TaskPriority} from "@/features/task/types/task.type.ts";
import i18n from "@/shared/libs/i18n/i18n";

export const getTaskActivityPriorityDisplayed = (priority: TaskPriority) => {
    switch (priority) {
        case "low":
            return i18n.t("task.priority.low");
        case "medium":
            return i18n.t("task.priority.medium");
        case "high":
            return i18n.t("task.priority.high");
    }
}