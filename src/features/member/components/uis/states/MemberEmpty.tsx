import EmptyState from "@/shared/components/feedback/EmptyState.tsx";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

const MemberEmpty = () => {
    const { t } = useAppTranslation();
    return (
        <EmptyState
            title={t("member.manage.empty.title")}
            description={t("member.manage.empty.description")}
        />
    );
};

export default MemberEmpty;