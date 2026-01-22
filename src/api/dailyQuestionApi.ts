import Api from "./api";
import type { DailyQuestionResponse } from "./types";

interface BackendQuestionResponse {
  _id: string;
  text: string;
  author: string;
  date: string;
}

const formatDateForApi = (date: string): string => {
  if (!date) {
    return new Date().toISOString().split("T")[0] + "T00:00:00.000Z";
  }
  if (date.includes("T")) {
    return date;
  }
  return `${date}T00:00:00.000Z`;
};

const DailyQuestionApi = {
  fetchDailyQuestion: async (date?: string): Promise<DailyQuestionResponse> => {
    try {
      const targetDate = formatDateForApi(
        date || (new Date().toISOString().split("T")[0] as string)
      );
      const url = `/questions/${targetDate}`;
      const method = "GET";

      const response = await Api.request<BackendQuestionResponse>({ url, method });

      if (!response) {
        throw new Error("No response from API");
      }

      if (!response._id || !response.text) {
        throw new Error("Invalid question data from API");
      }

      return {
        id: response._id,
        question: response.text,
        date: response.date,
      };
    } catch (error) {
      throw error;
    }
  },

  saveAnswer: async (_answer: string, _questionId?: string): Promise<void> => {},
};

export default DailyQuestionApi;
