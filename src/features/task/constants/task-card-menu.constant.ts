import type {TaskCardMenuItem} from "@/features/task/types/task-card-menu-item.type.ts";

export const TASK_CARD_MENU: {label: string; value: TaskCardMenuItem}[] = [
    {
        label: "common.edit",
        value: "edit"
    },
    {
        label: "task.move.title",
        value: "move"
    },
    {
        label: "task.remove.confirm",
        value: "remove"
    }
]