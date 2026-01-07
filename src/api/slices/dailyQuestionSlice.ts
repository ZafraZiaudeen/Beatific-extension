import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { fetchDailyQuestion, saveDailyAnswer } from "@/actions/dailyQuestionAction";
import { DEFAULT_QUESTION, STORAGE_KEYS } from "@/constants/dailyQuestionConstants";

interface DailyQuestionState {
    question: string;
    questionId?: string;
    answer: string;
    fadedOut: boolean;
    isFocused: boolean;
    loading: boolean;
    error: string | null;
    lastFetchDate: string | null;
}

const initialState: DailyQuestionState = {
    question: DEFAULT_QUESTION,
    questionId: undefined,
    answer: "",
    fadedOut: false,
    isFocused: false,
    loading: false,
    error: null,
    lastFetchDate: null,
};

const dailyQuestionSlice = createSlice({
    name: "dailyQuestion",
    initialState,
    reducers: {
        setQuestion: (state, action: PayloadAction<{ question: string; id?: string }>) => {
            state.question = action.payload.question;
            state.questionId = action.payload.id;
            localStorage.setItem(STORAGE_KEYS.QUESTION, action.payload.question);
            if (action.payload.id) {
                localStorage.setItem("dailyQuestionId", action.payload.id);
            }
        },
        setAnswer: (state, action: PayloadAction<string>) => {
            state.answer = action.payload;
            localStorage.setItem(STORAGE_KEYS.ANSWER, action.payload);
        },
        setFadedOut: (state, action: PayloadAction<boolean>) => {
            state.fadedOut = action.payload;
        },
        setIsFocused: (state, action: PayloadAction<boolean>) => {
            state.isFocused = action.payload;
        },
        initializeDailyQuestion: (state) => {
            // Load question and answer from localStorage
            const savedQuestion = localStorage.getItem(STORAGE_KEYS.QUESTION);
            const savedAnswer = localStorage.getItem(STORAGE_KEYS.ANSWER);
            const savedQuestionId = localStorage.getItem("dailyQuestionId");
            const savedDate = localStorage.getItem(STORAGE_KEYS.QUESTION_DATE);

            if (savedQuestion) {
                state.question = savedQuestion;
            }
            if (savedAnswer) {
                state.answer = savedAnswer;
            }
            if (savedQuestionId) {
                state.questionId = savedQuestionId;
            }
            if (savedDate) {
                state.lastFetchDate = savedDate;
            }

            const today = new Date().toISOString().split("T")[0];
            if (savedDate !== today) {
                state.answer = "";
                localStorage.removeItem(STORAGE_KEYS.ANSWER);
            }
        },
        clearAnswer: (state) => {
            state.answer = "";
            localStorage.removeItem(STORAGE_KEYS.ANSWER);
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchDailyQuestion.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchDailyQuestion.fulfilled, (state, action) => {
                state.loading = false;
                state.question = action.payload.question;
                state.questionId = action.payload.id;
                state.error = null;

                localStorage.setItem(STORAGE_KEYS.QUESTION, action.payload.question);
                if (action.payload.id) {
                    localStorage.setItem("dailyQuestionId", action.payload.id);
                }

                const today = new Date().toISOString().split("T")[0];
                state.lastFetchDate = today;
                localStorage.setItem(STORAGE_KEYS.QUESTION_DATE, today);
            })
            .addCase(fetchDailyQuestion.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Failed to fetch question";
            });

        builder
            .addCase(saveDailyAnswer.pending, () => {
            })
            .addCase(saveDailyAnswer.fulfilled, () => {
            })
            .addCase(saveDailyAnswer.rejected, () => {
            });
    },
});

export const {
    setQuestion,
    setAnswer,
    setFadedOut,
    setIsFocused,
    initializeDailyQuestion,
    clearAnswer,
} = dailyQuestionSlice.actions;

export default dailyQuestionSlice.reducer;
