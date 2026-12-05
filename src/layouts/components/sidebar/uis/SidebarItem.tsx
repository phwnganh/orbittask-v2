import type { Sidebar } from "@/layouts/types/sidebar.type.ts";
import { useSidebarStore } from "@/layouts/stores/sidebar.store.ts";
import { NavLink } from "react-router-dom";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

type SidebarItemProps = {
  item: Sidebar;
};
const SidebarItem = ({ item }: SidebarItemProps) => {
  const {t} = useAppTranslation();
  const Icon = item.icon;
  const { desktopCollapsed } = useSidebarStore();
  return (
    <NavLink
      to={item.path}
      end
      aria-labelledby={item.key}
      className={({ isActive }) =>
        `flex items-center ${desktopCollapsed ? "justify-center px-2" : "gap-3 px-3"} py-2 rounded-md hover:bg-bg-tertiary hover:text-text-primary cursor-pointer transition-all duration-200 ${isActive ? "text-text-primary bg-bg-tertiary" : "text-text-secondary"}`
      }
    >
      <Icon className={"w-5 h-5 shrink-0"} />
      <span
          id={item.key}
        className={`text-sm font-medium whitespace-nowrap transition-all duration-200 ${desktopCollapsed ? "opacity-0 w-0 overflow-hidden" : "opacity-100 w-auto"}`}
      >
        {item.label.startsWith("navigation.") ? t(item.label) : item.label}
      </span>
    </NavLink>
  );
};

export default SidebarItem;
