import SegmentedControl from "@/shared/components/inputs/SegmentedControl.tsx";
import {useProjectFilterStore} from "@/features/project/stores/project-filter.store.ts";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

const OwnershipFilter = () => {
    const {t} = useAppTranslation();
    const {ownership, setOwnership} = useProjectFilterStore()
    return (
        <div className={"flex flex-col gap-1"}>
            <span className={"text-xs text-text-muted font-medium"}>{t("project.filters.ownership")}</span>
            <SegmentedControl options={[
                {label: t("project.filters.all"), value: "all"},
                {label: t("project.filters.owned"), value: "owned"},
                {label: t("project.filters.joined"), value: "joined"}
            ]} value={ownership} onChange={setOwnership}/>
        </div>
    );
};

export default OwnershipFilter;