import type {TaskBoardMenuItem} from "@/features/task-board/types/task-board-menu-item.type.ts";

export const TASK_BOARD_MENU: {label: string; value: TaskBoardMenuItem}[] = [
    {
        label: "task.board.sort.newest",
        value: "newest"
    },
    {
        label: "task.board.sort.oldest",
        value: "oldest"
    },
    {
        label: "task.board.sort.priority",
        value: "priority"
    },
    {
        label: "task.board.sort.dueDate",
        value: "due_date"
    },
    {
        label: "task.board.sort.title",
        value: "title"
    }
]