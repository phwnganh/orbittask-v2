import {differenceInCalendarDays, format, isToday, startOfDay} from "date-fns";
import {isYesterday} from "date-fns/isYesterday";
import i18n from "@/shared/libs/i18n/i18n";

type DateStatus = {
    variant: "default" | "error" | "success" | "warning" | "info";
    label: string;
    fullDate: string;
}
export const getDueDateStatus = (dueDate?: string, completed?: boolean): DateStatus => {
    if(!dueDate){
        return {
            variant: "default",
            label: i18n.t("task.date.noDueDate"),
            fullDate: ""
        };
    }

    const today = startOfDay(new Date());
    const target = startOfDay(new Date(dueDate));
    const diffDays = differenceInCalendarDays(target, today);
    const fullDate = format(target, "MMM d");
    if(completed){
        return {
            variant: "success",
            label: fullDate,
            fullDate: fullDate,
        };
    }

    if(isToday(target)){
        return {
            variant: "warning",
            label: i18n.t("task.date.today"),
            fullDate: fullDate,
        }
    }

    if(diffDays > 0){
        if (diffDays === 1) {
            return {
                variant: "warning",
                label: i18n.t("task.date.tomorrow"),
                fullDate: fullDate,
            };
        }
        return {
            variant: "warning",
            label: i18n.t("task.date.daysLeft", {count: diffDays}),
            fullDate: fullDate,
        };
    }

    return {
        variant: "error",
        label: i18n.t("task.date.overdueDays", {count: Math.abs(diffDays)}),
        fullDate: fullDate,
    };
}

export const getStartDateStatus = (startDate?: string): DateStatus => {
    if(!startDate){
        return {
            variant: "default",
            label: i18n.t("task.date.today"),
            fullDate: ""
        }
    }
    const today = startOfDay(new Date())
    const target = startOfDay(new Date(startDate));

    const diffDays = differenceInCalendarDays(today, target);
    const fullDate = format(target, 'MMM d, yyyy');

    if(isToday(target)){
        return {
            variant: "info",
            label: i18n.t("task.date.today"),
            fullDate
        }
    }

    if(isYesterday(target)){
        return {
            variant: "default",
            label: i18n.t("task.date.yesterday"),
            fullDate
        }
    }

    if(diffDays > 1 && diffDays <= 7){
        return {
            variant: "default",
            label: i18n.t("task.date.daysAgo", {count: diffDays}),
            fullDate
        }
    }

    if(diffDays > 0){
        const futureDays = Math.abs(diffDays);
        if(futureDays === 1){
            return {
                variant: "info",
                label: i18n.t("task.date.tomorrow"),
                fullDate
            }
        }
    }
    return {
        variant: "default",
        label: format(target, "MMM d"),
        fullDate
    }
}