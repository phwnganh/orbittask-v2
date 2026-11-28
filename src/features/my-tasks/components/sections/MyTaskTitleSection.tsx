import type { Dispatch, SetStateAction } from "react";
import Button from "@/shared/components/button/Button.tsx";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

type MyTaskTitleSectionProps = {
  setCurrentMonth: Dispatch<SetStateAction<Date>>;
  setCurrentDate: Dispatch<SetStateAction<Date>>;
};
const MyTaskTitleSection = ({
  setCurrentMonth,
  setCurrentDate,
}: MyTaskTitleSectionProps) => {
  const { t } = useAppTranslation();
  const handleClickTodays = () => {
    setCurrentMonth(new Date());
    setCurrentDate(new Date());
  };
  return (
    <div className={"flex flex-wrap items-start justify-between gap-2"}>
      <div className="min-w-0">
        <h1 className={"font-bold text-2xl text-text-primary"}>{t("myTasks.title")}</h1>
        <p className={"text-sm text-text-secondary"}>
          {t("myTasks.subtitle")}
        </p>
      </div>
      <div className="shrink-0">
        <Button
          type={"button"}
          fullWidth={false}
          variant={"secondary"}
          onClick={handleClickTodays}
        >
          {t("myTasks.today")}
        </Button>
      </div>
    </div>
  );
};

export default MyTaskTitleSection;
