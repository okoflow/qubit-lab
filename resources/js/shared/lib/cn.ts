type ClassPart = string | false | null | undefined;

// Joins class names, skipping empty parts
export const cn = (...parts: ClassPart[]): string => {
  return parts
    .filter((part): part is string => {
      return Boolean(part);
    })
    .join(" ");
};
