import { useState } from "react";

export type MessageState = {
  errorMessage: string;
  successMessage: string;
};

const initialMessage: MessageState = {
  errorMessage: "",
  successMessage: "",
};

export const useMessage = () => useState<MessageState>(initialMessage);
