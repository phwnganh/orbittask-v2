import {
  type Control,
  Controller,
  type FieldErrors,
  type FieldValues,
  type Path,
} from "react-hook-form";
import SearchSelect from "@/shared/components/inputs/base-select/search-select/SearchSelect.tsx";
import Avatar from "@/shared/components/avatar/Avatar.tsx";
import { useMemberStore } from "@/features/member/stores/member.store.ts";
import type { Member } from "@/features/member/types/member.type.ts";
import type { Profile } from "@/features/auth/types/auth.type.ts";
import { getUserDisplayName } from "@/features/task-detail/utils/task-activity-user-display.util";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

type TaskAssigneeFieldProps<T extends FieldValues> = {
  control: Control<T>;
  errors: FieldErrors<T>;
  users?: Member[];
  me?: Profile | null;
};
const TaskAssigneeField = <T extends FieldValues>({
  control,
  errors,
  users,
  me,
}: TaskAssigneeFieldProps<T>) => {
  const {t} = useAppTranslation();
  const { keyword, setKeyword } = useMemberStore();
  return (
    <div className={"flex flex-col gap-1.5"}>
      <label className={"text-sm text-text-secondary font-medium"}>
        {t("task.form.assignee")}
      </label>
      <Controller
        control={control}
        render={({ field }) => {
          const selectedUser = users?.find(
            (user) => user.user_id === field.value,
          );
          return (
            <SearchSelect
              placeholder={t("task.form.assigneePlaceholder")}
              selected={selectedUser ? [selectedUser] : []}
              keyword={keyword}
              onSelected={(user) => {
                field.onChange(user.user_id);
              }}
              onSearch={setKeyword}
              items={users ?? []}
              renderItem={(user) => (
                <div className={"flex items-center gap-3"}>
                  <Avatar avatarUrl={user.avatar_url} size={"sm"} />
                  <div>
                    <p className={"text-text-primary"}>
                      {getUserDisplayName(
                        {
                          id: user.user_id,
                          first_name: user.first_name,
                          last_name: user.last_name,
                        },
                        me?.id,
                      )}
                    </p>
                    <p className={"text-sm text-text-muted"}>{user.email}</p>
                  </div>
                </div>
              )}
              getKey={(user) => user.user_id}
              selectedContent={
                selectedUser ? (
                  <div className={"flex items-center gap-3"}>
                    <Avatar avatarUrl={selectedUser.avatar_url} size={"sm"} />
                    <span className={"text-text-primary"}>
                      {getUserDisplayName(
                        {
                          id: selectedUser.user_id,
                          first_name: selectedUser.first_name,
                          last_name: selectedUser.last_name,
                        },
                        me?.id,
                      )}
                    </span>
                  </div>
                ) : undefined
              }
              onClearSelected={() => {
                field.onChange("");
              }}
              hideSelectedItem={false}
              isDisabled={(user) => user.user_id === field.value}
            />
          );
        }}
        name={"assignee_id" as Path<T>}
      />
      {errors.assignee_id && (
        <span className={"text-xs text-error"}>
          {String(errors.assignee_id.message)}
        </span>
      )}
    </div>
  );
};

export default TaskAssigneeField;
