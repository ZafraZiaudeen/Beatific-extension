import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { fetchDailyQuestion, saveDailyAnswer } from "@/actions/dailyQuestionAction";
import { DEFAULT_QUESTION } from "@/constants/dailyQuestionConstants";

const getDateStorageKey = (date: string, suffix: string): string => {
  return `dailyQuestion_${date}_${suffix}`;
};

interface DailyQuestionState {
  question: string;
  questionId?: string;
  answer: string;
  fadedOut: boolean;
  isFocused: boolean;
  loading: boolean;
  error: string | null;
  currentDate: string;
  lastFetchedDate: string | null;
}

const initialState: DailyQuestionState = {
  question: DEFAULT_QUESTION,
  questionId: undefined,
  answer: "",
  fadedOut: false,
  isFocused: false,
  loading: false,
  error: null,
  currentDate: new Date().toISOString().split("T")[0] as string,
  lastFetchedDate: null,
};

const dailyQuestionSlice = createSlice({
  name: "dailyQuestion",
  initialState,
  reducers: {
    setQuestion: (
      state,
      action: PayloadAction<{ question: string; id?: string; date?: string }>
    ) => {
      const date = action.payload.date || state.currentDate;
      state.question = action.payload.question;
      state.questionId = action.payload.id;

      localStorage.setItem(getDateStorageKey(date, "question"), action.payload.question);
      if (action.payload.id) {
        localStorage.setItem(getDateStorageKey(date, "questionId"), action.payload.id);
      }
    },

    setAnswer: (state, action: PayloadAction<string>) => {
      state.answer = action.payload;
      localStorage.setItem(getDateStorageKey(state.currentDate, "answer"), action.payload);
    },

    setAnswerForDate: (state, action: PayloadAction<{ answer: string; date: string }>) => {
      const { answer, date } = action.payload;
      if (date === state.currentDate) {
        state.answer = answer;
      }
      localStorage.setItem(getDateStorageKey(date, "answer"), answer);
    },

    setFadedOut: (state, action: PayloadAction<boolean>) => {
      state.fadedOut = action.payload;
    },

    setIsFocused: (state, action: PayloadAction<boolean>) => {
      state.isFocused = action.payload;
    },

    setCurrentDate: (state, action: PayloadAction<string>) => {
      const newDate = action.payload;

      if (state.currentDate === newDate) {
        return;
      }

      state.currentDate = newDate;

      const cachedQuestion = localStorage.getItem(getDateStorageKey(newDate, "question"));
      const cachedQuestionId = localStorage.getItem(getDateStorageKey(newDate, "questionId"));
      const cachedAnswer = localStorage.getItem(getDateStorageKey(newDate, "answer"));

      if (cachedQuestion) {
        state.question = cachedQuestion;
        state.questionId = cachedQuestionId || undefined;
      } else {
        state.question = "";
        state.questionId = undefined;
      }

      state.answer = cachedAnswer || "";
    },

    initializeDailyQuestion: (state) => {
      const today = new Date().toISOString().split("T")[0] as string;

      state.currentDate = today;

      const cachedQuestion = localStorage.getItem(getDateStorageKey(today, "question"));
      const cachedQuestionId = localStorage.getItem(getDateStorageKey(today, "questionId"));
      const cachedAnswer = localStorage.getItem(getDateStorageKey(today, "answer"));

      if (cachedQuestion) {
        state.question = cachedQuestion;
        state.questionId = cachedQuestionId || undefined;
        state.lastFetchedDate = today;
      } else {
        state.question = "";
        state.questionId = undefined;
        state.lastFetchedDate = null;
      }

      state.answer = cachedAnswer || "";
      state.loading = false;
    },

    clearAnswer: (state) => {
      state.answer = "";
      localStorage.removeItem(getDateStorageKey(state.currentDate, "answer"));
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDailyQuestion.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDailyQuestion.fulfilled, (state, action) => {
        const { question, id, requestedDate } = action.payload;

        state.loading = false;
        state.error = null;
        state.lastFetchedDate = requestedDate;

        localStorage.setItem(getDateStorageKey(requestedDate, "question"), question);
        if (id) {
          localStorage.setItem(getDateStorageKey(requestedDate, "questionId"), id);
        }
        if (requestedDate === state.currentDate) {
          state.question = question;
          state.questionId = id;

          const cachedAnswer = localStorage.getItem(getDateStorageKey(requestedDate, "answer"));
          if (cachedAnswer && !state.answer) {
            state.answer = cachedAnswer;
          }
        }
      })
      .addCase(fetchDailyQuestion.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload?.message || action.error?.message || "Failed to fetch question";
      });

    builder
      .addCase(saveDailyAnswer.pending, () => {})
      .addCase(saveDailyAnswer.fulfilled, () => {})
      .addCase(saveDailyAnswer.rejected, () => {});
  },
});

export const {
  setQuestion,
  setAnswer,
  setAnswerForDate,
  setFadedOut,
  setIsFocused,
  setCurrentDate,
  initializeDailyQuestion,
  clearAnswer,
} = dailyQuestionSlice.actions;

export default dailyQuestionSlice.reducer;
