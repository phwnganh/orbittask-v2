import SegmentedControl from "@/shared/components/inputs/SegmentedControl.tsx";
import {useProjectFilterStore} from "@/features/project/stores/project-filter.store.ts";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

const StatusFilter = () => {
    const {t} = useAppTranslation();
    const {status, setStatus} = useProjectFilterStore()
    return (
        <div className={"flex flex-col gap-1"}>
            <span className={"text-xs text-text-muted font-medium"}>{t("project.filters.status")}</span>
            <SegmentedControl options={[
                {label: t("project.filters.all"), value: "all"},
                {label: t("project.filters.active"), value: "active"},
                {label: t("project.filters.completed"), value: "completed"}
            ]} value={status} onChange={setStatus}/>
        </div>
    );
};

export default StatusFilter;