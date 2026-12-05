import {format} from "date-fns";
import type {MyTask} from "@/features/my-tasks/types/my-task.type.ts";
import {enUS, vi} from "date-fns/locale";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

type MyToDoTasksHeaderProps = {
    selectedDate: Date
    selectedDateTasks?: MyTask[]
}
const ToDoTasksHeader = ({selectedDate, selectedDateTasks}: MyToDoTasksHeaderProps) => {
    const {t, i18n} = useAppTranslation();
    const locale = i18n.resolvedLanguage === "vi" ? vi : enUS;
    const displayedDate = i18n.resolvedLanguage === "vi"
        ? t("myTasks.calendar.selectedDate", {date: format(selectedDate, "dd/MM")})
        : t("myTasks.calendar.selectedDate", {date: format(selectedDate, "MMMM d", {locale})});

    return (
        <div className={"mb-6"}>
            <h2 className={"text-base sm:text-lg font-semibold"}>
                {displayedDate}
            </h2>
            <p className={"text-xs sm:text-sm text-text-secondary mt-1"}>
                {format(selectedDate, "EEEE", {locale})} • {t("myTasks.taskCount", {count: selectedDateTasks?.length ?? 0})}
            </p>
        </div>
    );
};

export default ToDoTasksHeader;