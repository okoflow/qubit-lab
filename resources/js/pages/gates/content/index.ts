import { useContent } from "@/shared/i18n";
import { en } from "./en";
import { he } from "./he";
import { ko } from "./ko";
import { type GatesContent, ru } from "./ru";

const CONTENT = {
  ru,
  en,
  ko,
  he,
};

export const useGatesContent = (): GatesContent => {
  return useContent<GatesContent>(CONTENT);
};
