import EmptyState from "@/shared/components/feedback/EmptyState.tsx";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

const UserEmpty = () => {
    const { t } = useAppTranslation();
    return (
        <EmptyState
            title={t("member.invite.empty.title")}
            description={t("member.invite.empty.description")}
        />
    );
};

export default UserEmpty;