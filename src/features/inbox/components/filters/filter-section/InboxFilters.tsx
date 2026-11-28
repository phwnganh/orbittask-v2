import SegmentedControl from "@/shared/components/inputs/SegmentedControl.tsx";
import {useInboxFilterStore} from "@/features/inbox/stores/inbox-filter.store.ts";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

const InboxFilters = () => {
    const {t} = useAppTranslation();
    const {filter, setFilter} = useInboxFilterStore()
    return (
        <div className={"flex min-w-0 flex-col gap-1"}>
            <span className={"text-xs text-text-muted font-medium"}>{t("inbox.filters.label")}</span>
                <SegmentedControl options={[
                {label: t("inbox.filters.all"), value: "all"},
                {label: t("inbox.filters.overdue"), value: "overdue"},
                {label: t("inbox.filters.dueToday"), value: "due_today"},
                {label: t("inbox.filters.highPriority"), value: "high_priority"},
                {label: t("inbox.filters.inProgress"), value: "in_progress"}
            ]} value={filter} onChange={setFilter}/>
            
        </div>
    );
};

export default InboxFilters;