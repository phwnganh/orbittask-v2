import EmptyState from "@/shared/components/feedback/EmptyState.tsx";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

const CommentEmpty = () => {
    const {t} = useAppTranslation();
    return (
        <EmptyState title={t("comment.empty.title")} description={t("comment.empty.description")}/>
    );
};

export default CommentEmpty;