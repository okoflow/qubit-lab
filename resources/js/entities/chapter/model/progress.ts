import { create } from "zustand";

const STORAGE_KEY = "qubit-lab:read:v1";

type Progress = {
  // slugs of read chapters
  read: string[];
  hydrate: () => void;
  markRead: (slug: string) => void;
};

const load = (): string[] => {
  try {
    const stored: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");

    return Array.isArray(stored)
      ? stored.filter((slug): slug is string => {
          return typeof slug === "string";
        })
      : [];
  } catch {
    return [];
  }
};

// Read marks live in the reader's browser: the book has no accounts.
export const useProgress = create<Progress>((set, get) => {
  return {
    read: [],
    hydrate: () => {
      set({
        read: load(),
      });
    },
    markRead: (slug) => {
      if (get().read.includes(slug)) {
        return;
      }

      const read = [
        ...get().read,
        slug,
      ];

      set({
        read,
      });

      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(read));
      } catch {
        // storage is unavailable (private mode): the mark lasts until the tab is closed
      }
    },
  };
});
