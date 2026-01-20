import Api from "./api";

export interface Quote {
    _id: string;
    text: string;
    author?: string;
    date: string;
}

export interface BibleVerse {
    _id: string;
    text: string;
    bibleBook: string;
    chapter: number;
    verse: number;
    reference?: string; // Optional, in case we want to support legacy/virtual
    date: string;
}

const formatDateForBackend = (date: string): string => {
    if (date.includes("T")) return date;
    return `${date}T00:00:00.000Z`;
};

const ContentApi = {
    fetchQuote: async (date?: string): Promise<Quote | null> => {
        const targetDate = date || new Date().toISOString().split("T")[0];
        const formattedDate = formatDateForBackend(targetDate);
        const url = `/quotes/${formattedDate}`;
        const method = "GET";

        try {
            return await Api.request<Quote>({ url, method });
        } catch {
            return null;
        }
    },

    fetchBibleVerse: async (date?: string): Promise<BibleVerse | null> => {
        const targetDate = date || new Date().toISOString().split("T")[0];
        const formattedDate = formatDateForBackend(targetDate);
        const url = `/bible/${formattedDate}`;
        const method = "GET";

        try {
            return await Api.request<BibleVerse>({ url, method });
        } catch {
            return null;
        }
    },

    fetchDailyContent: async (
        preference: "quote" | "bible" = "quote",
        date?: string
    ): Promise<{ text: string; author?: string; reference?: string } | null> => {
        if (preference === "bible") {
            const verse = await ContentApi.fetchBibleVerse(date);
            return verse ? { text: verse.text, reference: verse.reference } : null;
        }
        const quote = await ContentApi.fetchQuote(date);
        return quote ? { text: quote.text, author: quote.author } : null;
    },
};

export default ContentApi;
