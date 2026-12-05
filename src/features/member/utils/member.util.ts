import type { TFunction } from "i18next";

export const getInviteStatusLabel = (inviteStatus: string, t: TFunction) => {
    switch (inviteStatus) {
        case 'none':
        case 'rejected':
            return t("member.invite.status.invite");
        case 'pending':
            return t("member.invite.status.invited");
        case 'accepted':
            return t("member.invite.status.alreadyMember");
        default:
            return '';
    }
}