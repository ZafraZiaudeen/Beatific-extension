import GamificationApi, {
  type GamificationData,
  type GamificationResponse,
} from "../api/gamificationApi";

class GamificationService {
  private static readonly MAX_POINTS_PER_DAY = 30;

  static getDefaultGamificationData(): GamificationData {
    return {
      points: 0,
      level: 1,
      streak: 0,
      lastActivityDate: null,
      dailyProgress: {
        plannerFieldsFilled: 0,
        dailyQuestionAnswered: false,
      },
    };
  }

  static calculateLevel(points: number): number {
    const progress = (points / this.MAX_POINTS_PER_DAY) * 100;

    if (progress >= 83) return 6;
    if (progress >= 66.4) return 5;
    if (progress >= 49.8) return 4;
    if (progress >= 33.2) return 3;
    if (progress >= 16.6) return 2;
    return 1;
  }

  static async addPlannerPoints(
    hasValue: boolean,
  ): Promise<GamificationResponse> {
    const today = new Date().toISOString().split("T")[0] as string;
    let currentData =
      GamificationApi.getLocalData(today) || this.getDefaultGamificationData();

    const pointsToAdd = hasValue ? 1 : 0;

    if (pointsToAdd > 0) {
      currentData = {
        ...currentData,
        points: currentData.points + pointsToAdd,
        lastActivityDate: today,
        dailyProgress: {
          ...currentData.dailyProgress,
          plannerFieldsFilled:
            currentData.dailyProgress.plannerFieldsFilled + 1,
        },
      };

      currentData.level = this.calculateLevel(currentData.points);
      GamificationApi.saveLocalData(today, currentData);
      window.dispatchEvent(new CustomEvent("togglesSaved"));
    }

    try {
      return await GamificationApi.updatePoints({
        points: pointsToAdd,
        source: "planner",
        date: today,
      });
    } catch (error) {
      console.warn(
        "Failed to sync planner points to API, saved locally:",
        error,
      );
      return { gamification: currentData, message: "Saved locally (offline)" };
    }
  }

  static async addDailyQuestionPoints(
    answer: string,
  ): Promise<GamificationResponse> {
    const today = new Date().toISOString().split("T")[0] as string;
    let currentData =
      GamificationApi.getLocalData(today) || this.getDefaultGamificationData();

    const shouldAwardPoints =
      answer.trim().length > 0 &&
      !currentData.dailyProgress.dailyQuestionAnswered;
    const pointsToAdd = shouldAwardPoints ? 3 : 0;

    if (pointsToAdd > 0) {
      currentData = {
        ...currentData,
        points: currentData.points + pointsToAdd,
        lastActivityDate: today,
        dailyProgress: {
          ...currentData.dailyProgress,
          dailyQuestionAnswered: true,
        },
      };

      currentData.level = this.calculateLevel(currentData.points);
      GamificationApi.saveLocalData(today, currentData);
      window.dispatchEvent(new CustomEvent("togglesSaved"));
    }

    try {
      return await GamificationApi.updatePoints({
        points: pointsToAdd,
        source: "dailyQuestion",
        date: today,
      });
    } catch (error) {
      console.warn(
        "Failed to sync daily question points to API, saved locally:",
        error,
      );
      return { gamification: currentData, message: "Saved locally (offline)" };
    }
  }

  static async resetDailyProgress(): Promise<GamificationResponse> {
    const today = new Date().toISOString().split("T")[0] as string;
    const defaultData = this.getDefaultGamificationData();
    GamificationApi.saveLocalData(today, defaultData);
    return { gamification: defaultData, message: "Daily progress reset" };
  }
}

export default GamificationService;
