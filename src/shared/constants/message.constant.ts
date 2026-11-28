export const SUCCESS_MESSAGE_MAP: Record<string, string> = {
  "Task completed successfully": "messages.taskCompleted",
  "Task status updated successfully": "messages.taskStatusUpdated",
};

export const ERROR_MESSAGE_MAP: Record<string, string> = {
  "Permission denied": "messages.permissionDenied",
};

export const resolveSuccessMessageKey = (message: unknown): string =>
  typeof message === "string" ? SUCCESS_MESSAGE_MAP[message] ?? message : "";

export const resolveErrorMessageKey = (message: unknown): string =>
  typeof message === "string" ? ERROR_MESSAGE_MAP[message] ?? message : "";
