import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import {
  fetchDailyQuestion,
  fetchPlannerDateQuestion,
  saveDailyAnswer,
} from "@/actions/dailyQuestionAction";
import { DEFAULT_QUESTION } from "@/constants/dailyQuestionConstants";

const getDateStorageKey = (date: string, suffix: string): string => {
  return `dailyQuestion_${date}_${suffix}`;
};

interface PlannerQuestionState {
  question: string;
  questionId?: string;
  answer: string;
  date: string;
  loading: boolean;
  error: string | null;
  hasQuestion: boolean;
}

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
  plannerQuestion: PlannerQuestionState;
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
  plannerQuestion: {
    question: "",
    questionId: undefined,
    answer: "",
    date: new Date().toISOString().split("T")[0] as string,
    loading: false,
    error: null,
    hasQuestion: false,
  },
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

    // Planner-specific reducers
    setPlannerQuestion: (
      state,
      action: PayloadAction<{ question: string; id?: string; date: string }>
    ) => {
      const { question, id, date } = action.payload;
      state.plannerQuestion.question = question;
      state.plannerQuestion.questionId = id;
      state.plannerQuestion.date = date;
      state.plannerQuestion.hasQuestion = !!question;

      localStorage.setItem(getDateStorageKey(date, "question"), question);
      if (id) {
        localStorage.setItem(getDateStorageKey(date, "questionId"), id);
      }
    },

    setPlannerAnswer: (state, action: PayloadAction<{ answer: string; date: string }>) => {
      const { answer, date } = action.payload;
      state.plannerQuestion.answer = answer;
      localStorage.setItem(getDateStorageKey(date, "answer"), answer);
    },

    setPlannerDate: (state, action: PayloadAction<string>) => {
      const newDate = action.payload;
      state.plannerQuestion.date = newDate;

      const cachedQuestion = localStorage.getItem(getDateStorageKey(newDate, "question"));
      const cachedQuestionId = localStorage.getItem(getDateStorageKey(newDate, "questionId"));
      const cachedAnswer = localStorage.getItem(getDateStorageKey(newDate, "answer"));

      if (cachedQuestion) {
        state.plannerQuestion.question = cachedQuestion;
        state.plannerQuestion.questionId = cachedQuestionId || undefined;
        state.plannerQuestion.hasQuestion = true;
      } else {
        state.plannerQuestion.question = "";
        state.plannerQuestion.questionId = undefined;
        state.plannerQuestion.hasQuestion = false;
      }

      state.plannerQuestion.answer = cachedAnswer || "";
    },

    clearPlannerQuestion: (state) => {
      state.plannerQuestion = {
        question: "",
        questionId: undefined,
        answer: "",
        date: state.plannerQuestion.date,
        loading: false,
        error: null,
        hasQuestion: false,
      };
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
        state.lastFetchedDate = action.meta.arg || new Date().toISOString().split("T")[0];
      });

    builder
      .addCase(saveDailyAnswer.pending, () => {})
      .addCase(saveDailyAnswer.fulfilled, () => {})
      .addCase(saveDailyAnswer.rejected, () => {});

    builder
      .addCase(fetchPlannerDateQuestion.pending, (state) => {
        state.plannerQuestion.loading = true;
        state.plannerQuestion.error = null;
      })
      .addCase(fetchPlannerDateQuestion.fulfilled, (state, action) => {
        const { question, id, requestedDate, hasQuestion } = action.payload;

        state.plannerQuestion.loading = false;
        state.plannerQuestion.error = null;
        state.plannerQuestion.date = requestedDate;
        state.plannerQuestion.hasQuestion = hasQuestion;

        if (hasQuestion && question) {
          state.plannerQuestion.question = question;
          state.plannerQuestion.questionId = id;

          localStorage.setItem(getDateStorageKey(requestedDate, "question"), question);
          if (id) {
            localStorage.setItem(getDateStorageKey(requestedDate, "questionId"), id);
          }
        } else {
          state.plannerQuestion.question = "";
          state.plannerQuestion.questionId = undefined;
        }

        const cachedAnswer = localStorage.getItem(getDateStorageKey(requestedDate, "answer"));
        state.plannerQuestion.answer = cachedAnswer || "";
      })
      .addCase(fetchPlannerDateQuestion.rejected, (state, action) => {
        state.plannerQuestion.loading = false;
        state.plannerQuestion.error =
          action.payload?.message || action.error?.message || "Failed to fetch question";
        state.plannerQuestion.hasQuestion = false;
        state.plannerQuestion.question = "";
        state.plannerQuestion.questionId = undefined;
      });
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
  setPlannerQuestion,
  setPlannerAnswer,
  setPlannerDate,
  clearPlannerQuestion,
} = dailyQuestionSlice.actions;

export default dailyQuestionSlice.reducer;
