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
import { monthNames } from "@/constants/dates";

const getPlannerDateString = (plannerDate: {
  day: number;
  month: string;
  year: number;
}): string => {
  const monthIndex = monthNames.indexOf(plannerDate.month as (typeof monthNames)[number]);
  const month = String(monthIndex + 1).padStart(2, "0");
  const day = String(plannerDate.day).padStart(2, "0");
  return `${plannerDate.year}-${month}-${day}`;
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

  const plannerCurrentDate = useAppSelector((state) => state.planner.currentDate);
  const planData = useAppSelector((state) => state.planner.planData);

  const authUser = useAppSelector((state) => state.auth.user);
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  const userName = authUser?.name || "Test";

  const gamificationTimerRef = useRef<number | null>(null);

  useEffect(() => {
    dispatch(initializeDailyQuestion());
  }, [dispatch]);

  useEffect(() => {
    const plannerDateStr = getPlannerDateString(plannerCurrentDate);

    if (plannerDateStr !== questionCurrentDate) {
      dispatch(setCurrentDate(plannerDateStr));
    }
  }, [dispatch, plannerCurrentDate, questionCurrentDate]);

  useEffect(() => {
    const currentDateStr = getPlannerDateString(plannerCurrentDate);

    if (loading) {
      return;
    }
    if (!isAuthenticated) {
      return;
    }

    const shouldFetch = !question || lastFetchedDate !== currentDateStr;

    if (shouldFetch) {
      dispatch(fetchDailyQuestion(currentDateStr));
    }
  }, [dispatch, question, lastFetchedDate, isAuthenticated, loading, plannerCurrentDate]);

  useEffect(() => {
    const planDailyQuestion = planData?.dailyQuestion;
    if (planDailyQuestion && typeof planDailyQuestion === "object") {
      const planAnswer = (planDailyQuestion as { answer?: string }).answer || "";
      if (planAnswer !== answer) {
        dispatch(setAnswer(planAnswer));
      }
    }
  }, [planData?.dailyQuestion, dispatch, answer]);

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
      const currentDateStr = getPlannerDateString(plannerCurrentDate);

      dispatch(setAnswer(value));

      if (value && questionId) {
        dispatch(saveDailyAnswer({ answer: value, questionId, date: currentDateStr }));
      }

      dispatch(
        updatePlanDataField({
          field: "dailyQuestion",
          value: {
            question: question,
            answer: value,
          },
        })
      );

      const today = new Date().toISOString().split("T")[0] as string;
      if (currentDateStr === today) {
        if (gamificationTimerRef.current) {
          clearTimeout(gamificationTimerRef.current);
        }
        gamificationTimerRef.current = window.setTimeout(() => {
          dispatch(addDailyQuestionPoints({ answer: value }));
        }, 500);
      }
    },
    [dispatch, questionId, question, plannerCurrentDate]
  );

  const updateQuestion = useCallback(
    (newQuestion: string, id?: string) => {
      const currentDateStr = getPlannerDateString(plannerCurrentDate);
      dispatch(setQuestion({ question: newQuestion, id, date: currentDateStr }));
    },
    [dispatch, plannerCurrentDate]
  );

  const setFocus = useCallback(
    (focused: boolean) => {
      dispatch(setIsFocused(focused));
    },
    [dispatch]
  );

  const refreshQuestion = useCallback(() => {
    const currentDateStr = getPlannerDateString(plannerCurrentDate);
    dispatch(fetchDailyQuestion(currentDateStr));
  }, [dispatch, plannerCurrentDate]);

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
