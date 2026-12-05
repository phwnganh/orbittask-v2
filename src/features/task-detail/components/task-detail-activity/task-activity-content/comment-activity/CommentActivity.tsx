import { useEffect, useRef, useState } from "react";
import Textarea from "@/shared/components/inputs/Textarea.tsx";
import Button from "@/shared/components/button/Button.tsx";
import CommentActivityActions from "@/features/task-detail/components/task-detail-activity/task-activity-content/comment-activity/CommentActivityActions.tsx";
import { useCommentStore } from "@/features/task-detail/stores/comment.store.ts";
import { useEditComment } from "@/features/task-detail/hooks/useEditComment.ts";
import { useProfile } from "@/features/profile/hooks/useProfile.ts";
import type { Task } from "@/features/task/types/task.type.ts";
import { useAppTranslation } from "@/shared/hooks/useAppTranslation";

type CommentActivityProps = {
  task: Task;
  commentId: string;
  content: string;
  userId: string;
  onReply?: () => void;
};
const CommentActivity = ({
  task,
  commentId,
  content,
  userId,
  onReply,
}: CommentActivityProps) => {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(content);
  const { mutate } = useEditComment();
  const { onOpenRemovingComment } = useCommentStore();
  const { data: user } = useProfile();
  const { t } = useAppTranslation();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const isMe = user?.id === userId;
  const handleEditComment = () => {
    mutate({
      task_id: task.id,
      comment_id: commentId,
      content: value.trim(),
    });
    setEditing(false);
  };

  useEffect(() => {
    if (!editing) {
      setValue(content);
    }
  }, [content, editing]);

  useEffect(() => {
    if (editing && textareaRef.current) {
      const textarea = textareaRef.current;
      const end = textarea.value.length;

      textarea.focus();
      textarea.setSelectionRange(end, end);
    }
  }, [editing]);

  if (content === "") {
    return (
      <p className={"italic text-text-secondary"}>
        {t("comment.deleted")}
      </p>
    );
  }
  return (
    <div
      className={
        "mt-2 group relative rounded-md border border-border-primary bg-bg-secondary px-3 py-2 transition"
      }
    >
      {isMe && editing ? (
        <>
          <Textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            variant="inline"
            rows={3}
            className="min-h-15 w-full max-w-full text-sm leading-5 wrap-break-word"
          />

          <div className="mt-2 flex gap-2 justify-end">
            <Button
              type={"button"}
              variant={"secondary"}
              fullWidth={false}
              size={"sm"}
              onClick={() => {
                setValue(content);
                setEditing(false);
              }}
            >
              {t("common.cancel")}
            </Button>

            <Button
              type={"button"}
              fullWidth={false}
              size={"sm"}
              onClick={handleEditComment}
            >
              {t("common.save")}
            </Button>
          </div>
        </>
      ) : (
        <>
          <p
            onClick={() => setEditing(true)}
            className="m-0 min-w-0 whitespace-pre-wrap wrap-break-word text-sm leading-5 cursor-text md:pr-16"
          >
            {content}
          </p>
          <CommentActivityActions
            onReply={onReply}
            onEdit={isMe ? () => setEditing(true) : undefined}
            onDelete={
              isMe ? () => onOpenRemovingComment(commentId, content) : undefined
            }
          />
        </>
      )}
    </div>
  );
};

export default CommentActivity;
