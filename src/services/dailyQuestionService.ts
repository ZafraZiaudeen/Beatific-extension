import DailyQuestionApi from "../api/dailyQuestionApi";
import type { DailyQuestionResponse } from "@/api/types";

class DailyQuestionService {
    static async fetchDailyQuestion(): Promise<DailyQuestionResponse> {
        return await DailyQuestionApi.fetchDailyQuestion();
    }

    static async saveAnswer(answer: string, questionId?: string): Promise<void> {
        try {
            await DailyQuestionApi.saveAnswer(answer, questionId);
        } catch (error) {
            console.warn("Failed to save answer to API:", error);
            throw error;
        }
    }
}

export default DailyQuestionService;
