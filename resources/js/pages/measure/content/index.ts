import { useContent } from "@/shared/i18n";
import { en } from "./en";
import { he } from "./he";
import { ko } from "./ko";
import { type MeasureContent, ru } from "./ru";

const CONTENT = {
  ru,
  en,
  ko,
  he,
};

export const useMeasureContent = (): MeasureContent => {
  return useContent<MeasureContent>(CONTENT);
};
