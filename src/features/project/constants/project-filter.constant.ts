import type {SortFilter} from "@/features/project/types/project-filter.type.ts";

export const SORT_OPTIONS: {label: string; value: SortFilter}[] = [
    {label: "project.sort.smart", value: "smart"},
    {label: "project.sort.overdue", value: "overdue_desc"},
    {label: "project.sort.myTasks", value: "my_tasks_desc"},
    {label: "project.sort.newest", value: "newest"},
    {label: "project.sort.oldest", value: "oldest"},
    {label: "project.sort.nameAsc", value: "name_asc"},
    {label: "project.sort.nameDesc", value: "name_desc"}
]