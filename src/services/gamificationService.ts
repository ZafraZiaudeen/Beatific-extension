import GamificationApi, {
  type GamificationData,
  type GamificationResponse,
  type UpdatePointsRequest,
} from "../api/gamificationApi";
import { calculateLevel } from "../utils/calculateLevel";

export const getDefaultGamificationData = (): GamificationData => {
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
};

const processPointUpdate = async (
  pointsToAdd: number,
  updateStateFn: (data: GamificationData) => GamificationData,
  source: UpdatePointsRequest["source"]
): Promise<GamificationResponse> => {
  const today = new Date().toISOString().split("T")[0] as string;
  let currentData = GamificationApi.getLocalData(today) || getDefaultGamificationData();

  if (pointsToAdd > 0) {
    currentData = updateStateFn(currentData);
    currentData.points += pointsToAdd;
    currentData.lastActivityDate = today;
    currentData.level = calculateLevel(currentData.points);

    GamificationApi.saveLocalData(today, currentData);
    window.dispatchEvent(new CustomEvent("togglesSaved"));
  }

  try {
    return await GamificationApi.updatePoints({
      points: pointsToAdd,
      source,
      date: today,
    });
  } catch {
    return { gamification: currentData, message: "Saved locally (offline)" };
  }
};

export const addPlannerPoints = async (hasValue: boolean): Promise<GamificationResponse> => {
  const pointsToAdd = hasValue ? 1 : 0;

  return processPointUpdate(
    pointsToAdd,
    (data) => ({
      ...data,
      dailyProgress: {
        ...data.dailyProgress,
        plannerFieldsFilled: data.dailyProgress.plannerFieldsFilled + 1,
      },
    }),
    "planner"
  );
};

export const addDailyQuestionPoints = async (answer: string): Promise<GamificationResponse> => {
  const today = new Date().toISOString().split("T")[0] as string;
  const currentData = GamificationApi.getLocalData(today) || getDefaultGamificationData();

  const shouldAwardPoints =
    answer.trim().length > 0 && !currentData.dailyProgress.dailyQuestionAnswered;
  const pointsToAdd = shouldAwardPoints ? 3 : 0;

  return processPointUpdate(
    pointsToAdd,
    (data) => ({
      ...data,
      dailyProgress: {
        ...data.dailyProgress,
        dailyQuestionAnswered: true,
      },
    }),
    "dailyQuestion"
  );
};

export const resetDailyProgress = async (): Promise<GamificationResponse> => {
  const today = new Date().toISOString().split("T")[0] as string;
  const defaultData = getDefaultGamificationData();
  GamificationApi.saveLocalData(today, defaultData);
  return { gamification: defaultData, message: "Daily progress reset" };
};

const GamificationService = {
  getDefaultGamificationData,
  addPlannerPoints,
  addDailyQuestionPoints,
  resetDailyProgress,
};

export default GamificationService;
