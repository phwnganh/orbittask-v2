import {useProjectFilterStore} from "@/features/project/stores/project-filter.store.ts";
import SegmentedControl from "@/shared/components/inputs/SegmentedControl.tsx";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

const RelevanceFilter = () => {
    const {t} = useAppTranslation();
    const {relevance, setRelevance} = useProjectFilterStore()
    return (
        <div className={"flex flex-col gap-1"}>
            <span className={"text-xs text-text-muted font-medium"}>{t("project.filters.focus")}</span>
            <SegmentedControl options={[
                {label: t("project.filters.all"), value: "all"},
                {label: t("project.filters.assignedToMe"), value: "my_tasks"},
                {label: t("project.filters.needsAttention"), value: "overdue"}
            ]} value={relevance} onChange={setRelevance}/>
        </div>
    );
};

export default RelevanceFilter;