import { useContent } from "@/shared/i18n";
import { en } from "./en";
import { he } from "./he";
import { ko } from "./ko";
import { type QubitContent, ru } from "./ru";

const CONTENT = {
  ru,
  en,
  ko,
  he,
};

export const useQubitContent = (): QubitContent => {
  return useContent<QubitContent>(CONTENT);
};
