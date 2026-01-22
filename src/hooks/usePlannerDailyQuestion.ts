import { useEffect, useCallback, useRef } from "react";
import { useAppDispatch, useAppSelector } from "@/api/hooks";
import { setPlannerAnswer } from "@/slices/dailyQuestionSlice";
import { fetchPlannerDateQuestion, saveDailyAnswer } from "@/actions/dailyQuestionAction";
import { addDailyQuestionPoints } from "@/actions/gamificationAction";
import { updatePlanDataField } from "@/slices/plannerSlice";
import { monthNames } from "@/constants/dates";

export const usePlannerDailyQuestion = () => {
  const dispatch = useAppDispatch();

  const plannerQuestion = useAppSelector((state) => state.dailyQuestion.plannerQuestion);
  const { question, questionId, answer, date, loading, error, hasQuestion } = plannerQuestion;

  const currentDate = useAppSelector((state) => state.planner.currentDate);
  const isToday = useAppSelector((state) => state.planner.isToday);
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  const gamificationTimerRef = useRef<number | null>(null);
  const lastFetchedDateRef = useRef<string | null>(null);

  const getPlannerDateString = useCallback((): string => {
    const monthIndex = monthNames.indexOf(currentDate.month as (typeof monthNames)[number]);
    return `${currentDate.year}-${String(monthIndex + 1).padStart(2, "0")}-${String(currentDate.day).padStart(2, "0")}`;
  }, [currentDate]);

  useEffect(() => {
    if (!isAuthenticated) {
      return;
    }

    const plannerDateStr = getPlannerDateString();

    if (lastFetchedDateRef.current === plannerDateStr) {
      return;
    }

    lastFetchedDateRef.current = plannerDateStr;
    dispatch(fetchPlannerDateQuestion(plannerDateStr));
  }, [dispatch, getPlannerDateString, isAuthenticated]);

  useEffect(() => {
    return () => {
      if (gamificationTimerRef.current) {
        clearTimeout(gamificationTimerRef.current);
      }
    };
  }, []);

  const updateAnswer = useCallback(
    (value: string) => {
      const plannerDateStr = getPlannerDateString();

      dispatch(setPlannerAnswer({ answer: value, date: plannerDateStr }));

      if (value && questionId) {
        dispatch(saveDailyAnswer({ answer: value, questionId, date: plannerDateStr }));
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

      if (isToday) {
        if (gamificationTimerRef.current) {
          clearTimeout(gamificationTimerRef.current);
        }
        gamificationTimerRef.current = window.setTimeout(() => {
          dispatch(addDailyQuestionPoints({ answer: value }));
        }, 500);
      }
    },
    [dispatch, questionId, question, isToday, getPlannerDateString]
  );

  const refreshQuestion = useCallback(() => {
    const plannerDateStr = getPlannerDateString();
    lastFetchedDateRef.current = null;
    dispatch(fetchPlannerDateQuestion(plannerDateStr));
  }, [dispatch, getPlannerDateString]);

  return {
    question,
    questionId,
    answer,
    date,
    loading,
    error,
    hasQuestion,
    isToday,

    updateAnswer,
    refreshQuestion,
  };
};
