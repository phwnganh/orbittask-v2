import type {MyTaskStatus} from "@/features/my-tasks/types/my-task.type.ts";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

type MyTaskStatisticProps = {
    statistics?: MyTaskStatus
}
const MyTaskStatistic = ({statistics}: MyTaskStatisticProps) => {
    const {t} = useAppTranslation();
    return (
        <div className={"flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-border-primary bg-bg-secondary px-4 py-3"}>
            <div className={"flex items-center gap-2"}>
                <div className={"w-2 h-2 shrink-0 rounded-full bg-error"}/>
                <span className={"text-sm text-text-primary"}>
                    {t("myTasks.stats.overdue", {count: statistics?.overdue_tasks ?? 0})}
                </span>
            </div>
            <div className={"hidden w-px h-4 bg-border-primary sm:block"} />

            <div className={"flex items-center gap-2"}>
                <div className={"w-2 h-2 rounded-full bg-warning"} />
                <span className={"text-sm text-text-primary"}>
                    {t("myTasks.stats.dueToday", {count: statistics?.today_tasks ?? 0})}
                </span>
            </div>
        </div>
    );
};

export default MyTaskStatistic;