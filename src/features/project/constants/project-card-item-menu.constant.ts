import type {ProjectCardItemMenu} from "@/features/project/types/project-card-item-menu.type.ts";

export const getProjectCardItemMenu = (isPinned?: boolean): {
    label: string;
    value: ProjectCardItemMenu
}[] => {
    return [
        {
            label: "common.edit",
            value: "edit",
        },
        {
            label: isPinned ? "project.card.unpin" : "project.card.pin",
            value: isPinned ? "unpin" : "pin"
        },
        {label: "project.card.archive", value: "archive"},
        {label: "common.delete", value: "delete"},
    ]
}