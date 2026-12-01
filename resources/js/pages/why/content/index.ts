import { useContent } from "@/shared/i18n";
import { en } from "./en";
import { he } from "./he";
import { ko } from "./ko";
import { ru, type WhyContent } from "./ru";

const CONTENT = {
  ru,
  en,
  ko,
  he,
};

export const useWhyContent = (): WhyContent => {
  return useContent<WhyContent>(CONTENT);
};
