import NotificationIcon from "@/assets/icons/notification-icon.svg?react";
import LanguageIcon from "@/assets/icons/language-icon.svg?react";
import Badge from "@/shared/components/data-display/Badge.tsx";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";
import HeaderActionDropdownItem from "../uis/HeaderActionDropdownItem";
import Dropdown from "@/shared/components/dropdown/Dropdown";
import DropdownTrigger from "@/shared/components/dropdown/DropdownTrigger";
import DropdownContent from "@/shared/components/dropdown/DropdownContent";

const HeaderAction = () => {
  const {t} = useAppTranslation();
  const unreadCount = 33;

  return (
    <div className={"flex items-center gap-6 pr-8"}>
      <button
        type={"button"}
        aria-label={t("navigation.openNotifications")}
        className={
          "relative hover:bg-bg-tertiary p-2 rounded-md transition focus:outline-none focus:ring-2 focus:ring-primary"
        }
      >
        <NotificationIcon className={"w-6 h-6"} />

        {unreadCount > 0 && (
          <Badge
            size={"sm"}
            count={unreadCount}
            variant={"noti"}
            className={"absolute top-1 right-0 ring-2 ring-bg-primary"}
          />
        )}
      </button>

      <Dropdown>
        <DropdownTrigger<HTMLButtonElement>>
          {(props) => (
            <button
              {...props}
              type={"button"}
              aria-label={t("navigation.changeLanguage")}
              aria-haspopup="true"
              className={
                "hover:bg-bg-tertiary p-2 rounded-md transition focus:outline-none focus:ring-2 focus:ring-primary"
              }
            >
              <LanguageIcon className={"w-6 h-6"} />
            </button>
          )}
        </DropdownTrigger>

        <DropdownContent>
          <HeaderActionDropdownItem/>
        </DropdownContent>
      </Dropdown>
    </div>
  );
};

export default HeaderAction;
