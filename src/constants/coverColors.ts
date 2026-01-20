export const coverColors = ["#FFEEEF", "#FFC4C4", "#E5DBFF", "#C4E2FF", "#C2C694"] as const;

export type CoverColor = (typeof coverColors)[number];
