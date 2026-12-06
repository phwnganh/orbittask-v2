import ArrowRight from "@/assets/icons/arrow-right-icon.svg?react";
import type { ReactNode } from "react";
type TaskActivityChangeProps = {
  label: string;
  from: ReactNode;
  to: ReactNode;
  direction?: "horizontal" | "vertical";
};
const TaskActivityChanged = ({
  label,
  from,
  to,
  direction = "horizontal",
}: TaskActivityChangeProps) => {
  const layoutClass = direction === "vertical"
  ? "flex flex-col items-start gap-2"
  : "flex flex-col items-start gap-2 md:flex-row md:items-center md:gap-3"
  return (
    <div className={"min-w-0 space-y-2"}>
      <p className={"text-sm text-text-secondary"}>{label}</p>

      <div
        className={`min-w-0 ${layoutClass}`}
      >
        <div className="min-w-0 max-w-full">{from}</div>

        <ArrowRight
          className={`w-3 h-3 shrink-0 text-text-primary ${direction === "horizontal" && "rotate-90 md:rotate-0"}`}
        />

        <div className="min-w-0 max-w-full">{to}</div>
      </div>
    </div>
  );
};

export default TaskActivityChanged;
