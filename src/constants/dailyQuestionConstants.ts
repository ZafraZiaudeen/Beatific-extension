export const DEFAULT_QUESTION = "What does success mean to me, and am I living in alignment with that?";

export const STORAGE_KEYS = {
    QUESTION: "dailyQuestion",
    ANSWER: "dailyQuestionAnswer",
    QUESTION_DATE: "dailyQuestionDate",
} as const;

export const FADE_TIMEOUT = 10000;

export const PLACEHOLDER_TEXT = "I...";

export const ANIMATION_DURATION = {
    FADE: 3000,
    SCALE_IN: 200,
    SCALE_OUT: 200,
} as const;
