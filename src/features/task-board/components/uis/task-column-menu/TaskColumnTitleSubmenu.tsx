import DropdownSubmenu from "@/shared/components/dropdown/DropdownSubmenu.tsx";
import DropdownSubmenuTrigger from "@/shared/components/dropdown/DropdownSubmenuTrigger.tsx";
import DropdownSubmenuContent from "@/shared/components/dropdown/DropdownSubmenuContent.tsx";
import { useTaskBoardStore } from "@/features/task-board/stores/task-board.store.ts";
import type { Task } from "@/features/task/types/task.type.ts";
import DropdownSelectedItem from "@/shared/components/dropdown/DropdownSelectedItem";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

type TaskColumnTitleSubmenuProps = {
  label: string;
  status: Task["status"];
};
const TaskColumnTitleSubmenu = ({
  label,
  status,
}: TaskColumnTitleSubmenuProps) => {
  const {t} = useAppTranslation();
  const { setSort, sorts } = useTaskBoardStore();
  return (
    <DropdownSubmenu>
      <DropdownSubmenuTrigger>{label}</DropdownSubmenuTrigger>
      <DropdownSubmenuContent>
        <DropdownSelectedItem
          selected={sorts[status] === "title_a_z"}
          onClick={() => setSort(status, "title_a_z")}
        >
          {t("task.board.sort.aToZ")}
        </DropdownSelectedItem>
        <DropdownSelectedItem
          selected={sorts[status] === "title_z_a"}
          onClick={() => setSort(status, "title_z_a")}
        >
          {t("task.board.sort.zToA")}
        </DropdownSelectedItem>
      </DropdownSubmenuContent>
    </DropdownSubmenu>
  );
};

export default TaskColumnTitleSubmenu;
