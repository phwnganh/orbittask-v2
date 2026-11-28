import type {InboxSort} from "@/features/inbox/types/inbox-filters.type.ts";

export const INBOX_SORT_OPTIONS: {label: string; value: InboxSort}[] = [
    {label: "inbox.sort.smart", value: "smart"},
    {label: "inbox.sort.nearestDueDate", value: "nearest_due_date"},
    {label: "inbox.sort.recentlyCreated", value: "recently_created"}
]