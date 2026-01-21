import ContentApi, { type Quote, type BibleVerse } from "../api/contentApi";

class ContentService {
  static async fetchQuote(date?: string): Promise<Quote | null> {
    return await ContentApi.fetchQuote(date);
  }

  static async fetchBibleVerse(date?: string): Promise<BibleVerse | null> {
    return await ContentApi.fetchBibleVerse(date);
  }
}

export default ContentService;
