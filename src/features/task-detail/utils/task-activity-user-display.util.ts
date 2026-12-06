import i18n from "@/shared/libs/i18n/i18n";

type UserDisplayMember = {
  id: string;
  first_name?: string;
  last_name?: string;
};

export const getUserDisplayName = (
  member?: UserDisplayMember | null,
  currentUserId?: string,
) => {
  if (!member) return "";

  return member.id === currentUserId
    ? i18n.t("common.me")
    : `${member.first_name || ""} ${member.last_name || ""}`.trim();
};

export const isCurrentUserDisplay = (
  member?: UserDisplayMember | null,
  currentUserId?: string,
): boolean => {
  return !!member && member.id === currentUserId;
};
