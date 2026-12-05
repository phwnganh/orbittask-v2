import {addMonths, format, subMonths} from "date-fns";
import type {Dispatch, SetStateAction} from "react";
import ChevronIcon from '@/assets/icons/chevron-right-icon.svg?react'
import Button from "@/shared/components/button/Button.tsx";
import {enUS, vi} from "date-fns/locale";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";
type CalendarHeaderProps = {
    currentMonth: Date;
    setCurrentMonth: Dispatch<SetStateAction<Date>>;
}
const CalendarHeader = ({currentMonth, setCurrentMonth}: CalendarHeaderProps) => {
    const {t, i18n} = useAppTranslation();
    const locale = i18n.resolvedLanguage === "vi" ? vi : enUS;
    const monthYear = format(currentMonth, "MMMM yyyy", {locale});
    const displayedMonthYear = i18n.resolvedLanguage === "vi"
        ? monthYear.charAt(0).toLocaleUpperCase("vi") + monthYear.slice(1)
        : monthYear;

    return (
        <div className={"flex items-center justify-between mb-6"}>
            <Button type={"button"} fullWidth={false} variant={"secondary"}
                aria-label={t("myTasks.calendar.previousMonth")}
                onClick={() => setCurrentMonth((prev) => subMonths(prev, 1))}
            >
                <ChevronIcon className={"w-6 h-6 shrink-0 rotate-180"}/>
            </Button>
            <h2 className={"font-semibold text-base sm:text-lg"}>
                {displayedMonthYear}
            </h2>
            <Button type={"button"} fullWidth={false} variant={"secondary"}
                aria-label={t("myTasks.calendar.nextMonth")}
                onClick={() => setCurrentMonth((prev) => addMonths(prev, 1))}
                className={"p-2 rounded-xl hover:bg-bg-tertiary transition"}
            >
                <ChevronIcon className={"w-6 h-6 shrink-0"}/>
            </Button>
        </div>
    );
};

export default CalendarHeader;