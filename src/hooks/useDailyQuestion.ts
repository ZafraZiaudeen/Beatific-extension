import { useEffect, useCallback } from "react";
import { useAppDispatch, useAppSelector } from "@/api/hooks";
import {
    setAnswer,
    setQuestion,
    setFadedOut,
    setIsFocused,
    initializeDailyQuestion,
} from "@/api/slices/dailyQuestionSlice";
import { fetchDailyQuestion, saveDailyAnswer } from "@/actions/dailyQuestionAction";
import { FADE_TIMEOUT } from "@/constants/dailyQuestionConstants";

export const useDailyQuestion = () => {
    const dispatch = useAppDispatch();
    const { question, questionId, answer, fadedOut, isFocused, loading, error } = useAppSelector(
        (state) => state.dailyQuestion
    );

    const getUserName = useCallback(() => {
        try {
            const user = localStorage.getItem("user");
            if (user) {
                const parsedUser = JSON.parse(user);
                return parsedUser?.name || "Test";
            }
        } catch (e) {
            console.error("Error getting user name:", e);
        }
        return "Test";
    }, []);

    const userName = getUserName();

    useEffect(() => {
        dispatch(initializeDailyQuestion());
    }, [dispatch]);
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

    const updateAnswer = useCallback(
        (value: string) => {
            dispatch(setAnswer(value));
            if (value && questionId) {
                dispatch(saveDailyAnswer({ answer: value, questionId }));
            }
        },
        [dispatch, questionId]
    );

    const updateQuestion = useCallback(
        (newQuestion: string, id?: string) => {
            dispatch(setQuestion({ question: newQuestion, id }));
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
        dispatch(fetchDailyQuestion());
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

        updateAnswer,
        updateQuestion,
        setFocus,
        refreshQuestion,
    };
};
