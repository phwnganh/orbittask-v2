import type {BadgeProps} from "@/shared/components/data-display/Badge.tsx";
import type {ProjectHealth} from "@/features/project/types/project.type.ts";
import type {ProgressProps} from "@/shared/components/Progress.tsx";

type ProjectStatusConfig = {
    label: string;
    badgeVariant: BadgeProps["variant"];
    progressVariant: ProgressProps["variant"];
}
export const PROJECT_STATUS: Record<ProjectHealth, ProjectStatusConfig> = {
    on_track: {
        label: "project.status.onTrack",
        badgeVariant: "info",
        progressVariant: "default"
    },
    at_risk: {
        label: "project.status.atRisk",
        badgeVariant: "warning",
        progressVariant: "warning"
    },
    completed: {
        label: "project.status.completed",
        badgeVariant: "success",
        progressVariant: "success"
    }
}