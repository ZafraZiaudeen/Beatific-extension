import { useEffect, useCallback, useRef } from "react";
import { useAppDispatch, useAppSelector } from "@/api/hooks";
import {
  setAnswer,
  setQuestion,
  setFadedOut,
  setIsFocused,
  setCurrentDate,
  initializeDailyQuestion,
} from "@/slices/dailyQuestionSlice";
import { fetchDailyQuestion, saveDailyAnswer } from "@/actions/dailyQuestionAction";
import { addDailyQuestionPoints } from "@/actions/gamificationAction";
import { updatePlanDataField } from "@/slices/plannerSlice";
import { FADE_TIMEOUT } from "@/constants/dailyQuestionConstants";

const getTodayDateString = (): string => {
  return new Date().toISOString().split("T")[0] as string;
};

export const useDailyQuestion = () => {
  const dispatch = useAppDispatch();

  const {
    question,
    questionId,
    answer,
    fadedOut,
    isFocused,
    loading,
    error,
    currentDate: questionCurrentDate,
    lastFetchedDate,
  } = useAppSelector((state) => state.dailyQuestion);

  const plannerIsToday = useAppSelector((state) => state.planner.isToday);

  const authUser = useAppSelector((state) => state.auth.user);
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  const userName = authUser?.name || "Test";

  const gamificationTimerRef = useRef<number | null>(null);

  useEffect(() => {
    dispatch(initializeDailyQuestion());
  }, [dispatch]);

  // Always use today's date for the daily question state
  useEffect(() => {
    const today = getTodayDateString();

    if (today !== questionCurrentDate) {
      dispatch(setCurrentDate(today));
    }
  }, [dispatch, questionCurrentDate]);

  useEffect(() => {
    const today = getTodayDateString();

    if (loading) {
      return;
    }
    if (!isAuthenticated) {
      return;
    }

    const shouldFetch = !question || lastFetchedDate !== today;

    if (shouldFetch) {
      dispatch(fetchDailyQuestion(today));
    }
  }, [dispatch, question, lastFetchedDate, isAuthenticated, loading]);

  useEffect(() => {
    let timer: number;

    const resetTimer = () => {
      dispatch(setFadedOut(false));
      clearTimeout(timer);
      timer = window.setTimeout(() => dispatch(setFadedOut(true)), FADE_TIMEOUT);
    };

    resetTimer();
    window.addEventListener("mousemove", resetTimer);
    window.addEventListener("keydown", resetTimer);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("mousemove", resetTimer);
      window.removeEventListener("keydown", resetTimer);
    };
  }, [dispatch]);

  useEffect(() => {
    return () => {
      if (gamificationTimerRef.current) {
        clearTimeout(gamificationTimerRef.current);
      }
    };
  }, []);

  const updateAnswer = useCallback(
    (value: string) => {
      const today = getTodayDateString();

      dispatch(setAnswer(value));

      if (value && questionId) {
        dispatch(saveDailyAnswer({ answer: value, questionId, date: today }));
      }

      if (plannerIsToday) {
        dispatch(
          updatePlanDataField({
            field: "dailyQuestion",
            value: {
              question: question,
              answer: value,
            },
          })
        );
      }

      if (gamificationTimerRef.current) {
        clearTimeout(gamificationTimerRef.current);
      }
      gamificationTimerRef.current = window.setTimeout(() => {
        dispatch(addDailyQuestionPoints({ answer: value }));
      }, 500);
    },
    [dispatch, questionId, question, plannerIsToday]
  );

  const updateQuestion = useCallback(
    (newQuestion: string, id?: string) => {
      const today = getTodayDateString();
      dispatch(setQuestion({ question: newQuestion, id, date: today }));
    },
    [dispatch]
  );

  const setFocus = useCallback(
    (focused: boolean) => {
      dispatch(setIsFocused(focused));
    },
    [dispatch]
  );

  const refreshQuestion = useCallback(() => {
    const today = getTodayDateString();
    dispatch(fetchDailyQuestion(today));
  }, [dispatch]);

  return {
    question,
    questionId,
    answer,
    fadedOut,
    isFocused,
    loading,
    error,
    userName,
    currentDate: questionCurrentDate,

    updateAnswer,
    updateQuestion,
    setFocus,
    refreshQuestion,
  };
};
