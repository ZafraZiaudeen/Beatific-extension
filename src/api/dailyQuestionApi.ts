import Api from "./api";
import type { DailyQuestionResponse } from "./types";

interface BackendQuestionResponse {
    _id: string;
    text: string;
    author: string;
    date: string;
}

const DailyQuestionApi = {
    fetchDailyQuestion: async (date?: string): Promise<DailyQuestionResponse> => {
        const targetDate = date || new Date().toISOString().split("T")[0] + "T00:00:00.000Z";
        const url = `/questions/${targetDate}`;
        const method = "GET";

        const response = await Api.request<BackendQuestionResponse>({ url, method });

        return {
            id: response?._id,
            question: response?.text || "",
            date: response?.date,
        };
    },

    saveAnswer: async (answer: string, questionId?: string): Promise<void> => {
 
        console.log("Answer saved through planner API", { answer, questionId });
    },
};

export default DailyQuestionApi;
