import GamificationApi, {
  type GamificationData,
  type GamificationResponse,
} from "../api/gamificationApi";

const FILLED_FIELDS_KEY = "gamification-filled-fields";

const totalScores: Record<string, number> = {
  excitedAbout: 1,
  sleep: 2,
  sleepMood: 1,
  mainThreeTodo: 6,
  dailyTodo: 3,
  meals: 3,
  water: 2,
  meditation: 2,
  relaxation: 2,
  exercise: 3,
  todayHappyScale: 1,
  todayHappyMoment: 1,
  todayQuestion: 1,
  mainThreeFull: 2,
};

const noTextRegex = /^\s*$/;

const stripHtml = (html: string): string => {
  if (!html) return "";
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, "")
    .replace(/&lt;/g, "")
    .replace(/&gt;/g, "")
    .trim();
};

const isTextEmpty = (text: string | undefined): boolean => {
  if (!text) return true;
  const cleaned = stripHtml(text);
  return noTextRegex.test(cleaned);
};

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

  private static getPlannerEnabled(): string[] {
    const DEFAULT_ENABLED = [
      "excitedAbout",
      "sleep",
      "sleepMood",
      "dreamsJournal",
      "mainThreeTodo",
      "dailyTodo",
      "breakfast",
      "lunch",
      "dinner",
      "water",
      "exercise",
      "meditation",
      "relaxation",
      "todayHappyScale",
      "todayHappyMoment",
      "todayQuestion",
      "tonightGrateful",
    ];

    try {
      const storageResult = localStorage.getItem("plannerToggles");
      if (!storageResult) {
        return DEFAULT_ENABLED;
      }

      const parsed = JSON.parse(storageResult);
      if (!parsed || Object.keys(parsed).length === 0) {
        return DEFAULT_ENABLED;
      }

      const filtered = Object.keys(parsed).filter((item) => item !== "calories");
      const enabled = filtered.filter((item) => parsed[item]?.value);
      return enabled.length > 0 ? enabled : DEFAULT_ENABLED;
    } catch {
      return DEFAULT_ENABLED;
    }
  }

  private static getMainTodoPoints(data: Array<{ text?: string; checked?: boolean }>): number {
    let points = 0;
    data.forEach((todo) => {
      if (!isTextEmpty(todo?.text)) points += 1;
      if (todo?.checked) points += 1;
    });

    const isEmpty = data.find((todo) => isTextEmpty(todo?.text) || !todo.checked);
    if (!isEmpty) points += 2;

    return points;
  }

  private static getTodoPoints(data: Array<{ text?: string; checked?: boolean }>): number {
    let points = 0;
    data.forEach((todo) => {
      if (!isTextEmpty(todo?.text)) points += 0.5;
      if (todo?.checked) points += 0.5;
    });
    return points;
  }

  private static getMealsPoints(
    meals: Record<string, Array<{ meal?: string; calories?: string }>>,
    enabled: string[]
  ): number {
    let points = 0;
    if (!meals) return 0;

    Object.keys(meals).forEach((key) => {
      if (!enabled.includes(key)) return;

      const mealArray = meals[key];
      if (Array.isArray(mealArray)) {
        mealArray.forEach((item) => {
          if (!isTextEmpty(item?.meal)) points += 1;
        });
      }
    });

    const hasBreakfastCalories =
      meals.breakfast &&
      Array.isArray(meals.breakfast) &&
      meals.breakfast.some((item) => !isTextEmpty(item?.calories));
    const hasLunchCalories =
      meals.lunch &&
      Array.isArray(meals.lunch) &&
      meals.lunch.some((item) => !isTextEmpty(item?.calories));
    const hasDinnerCalories =
      meals.dinner &&
      Array.isArray(meals.dinner) &&
      meals.dinner.some((item) => !isTextEmpty(item?.calories));

    if (hasBreakfastCalories && hasLunchCalories && hasDinnerCalories) {
      points += 1;
    }

    return points;
  }

  static getPoints(data: Record<string, unknown>): number {
    if (!data) return 0;
    if (!data.mainThreeTodo) return 0;

    const enabled = this.getPlannerEnabled();
    let enabledPoints = 0;

    const hasMealToggle =
      enabled.includes("breakfast") || enabled.includes("lunch") || enabled.includes("dinner");
    let mealsCounted = false;

    enabled.forEach((item) => {
      if (item === "breakfast" || item === "lunch" || item === "dinner") {
        if (!mealsCounted && hasMealToggle) {
          enabledPoints += totalScores["meals"] || 0;
          mealsCounted = true;
        }
        return;
      }

      if (item !== "mainThreeFull" && totalScores[item as keyof typeof totalScores]) {
        enabledPoints += totalScores[item as keyof typeof totalScores];
      }
    });

    if (enabledPoints === 0) return 0;

    const multiplier = 30 / enabledPoints;

    const todoPoints = enabled.includes("mainThreeTodo")
      ? this.getMainTodoPoints(data.mainThreeTodo as Array<{ text?: string; checked?: boolean }>)
      : 0;

    const dailyTodoPoints = this.getTodoPoints(
      (data.dailyToDo as Array<{ text?: string; checked?: boolean }>) || []
    );

    let mealsData: Record<string, Array<{ meal?: string; calories?: string }>> = {};
    if (data.meals) {
      mealsData = data.meals as Record<string, Array<{ meal?: string; calories?: string }>>;
    } else {
      if (data.breakfast)
        mealsData.breakfast = data.breakfast as Array<{ meal?: string; calories?: string }>;
      if (data.lunch) mealsData.lunch = data.lunch as Array<{ meal?: string; calories?: string }>;
      if (data.dinner)
        mealsData.dinner = data.dinner as Array<{ meal?: string; calories?: string }>;
    }
    const mealsPoints = this.getMealsPoints(mealsData, enabled);

    const sleepHoursPoints = enabled.includes("sleep")
      ? (data.sleep as { hours?: string })?.hours
        ? 2
        : 0
      : 0;

    const sleepMoodPoints = enabled.includes("sleepMood")
      ? (data.sleep as { mood?: string })?.mood
        ? 1
        : 0
      : 0;

    const excitedAboutPoints = enabled.includes("excitedAbout")
      ? !noTextRegex.test(stripHtml((data.excitedAbout as string)?.trim() || ""))
        ? 1
        : 0
      : 0;

    const waterValue = (data.waterLevel as number) || (data.water as number) || 0;
    const waterPoints = enabled.includes("water")
      ? waterValue >= 6
        ? 2
        : waterValue >= 3
          ? 1
          : 0
      : 0;

    const meditationPoints = enabled.includes("meditaion") ? (data.meditation ? 2 : 0) : 0;

    const relaxationPoints = enabled.includes("relaxation") ? (data.relaxation ? 2 : 0) : 0;

    const exercisePoints = enabled.includes("exercise") ? (data.exercise ? 3 : 0) : 0;

    const happyScalePoints = enabled.includes("todayHappyScale")
      ? data.happyScale
        ? Number(data.happyScale) > 0
          ? 1
          : 0
        : 0
      : 0;

    const happyMomentPoints = enabled.includes("todayHappyMoment")
      ? !noTextRegex.test(stripHtml((data.happyMoment as string)?.trim() || ""))
        ? 1
        : 0
      : 0;

    const dailyQuestionPoints = enabled.includes("todayQuestion")
      ? !noTextRegex.test(
          stripHtml((data.dailyQuestion as { answer?: string })?.answer?.trim() || "")
        )
        ? 1
        : 0
      : 0;

    const totalPoints =
      todoPoints +
      dailyTodoPoints +
      mealsPoints +
      sleepHoursPoints +
      sleepMoodPoints +
      excitedAboutPoints +
      waterPoints +
      meditationPoints +
      relaxationPoints +
      exercisePoints +
      happyScalePoints +
      happyMomentPoints +
      dailyQuestionPoints;

    const finalPoints = totalPoints * multiplier;
    if (isNaN(finalPoints) || !isFinite(finalPoints)) {
      console.warn("[Gamification] getPoints: Invalid calculation result", {
        totalPoints,
        multiplier,
        enabledPoints,
        enabled,
      });
      return 0;
    }

    return Math.round(finalPoints);
  }
  private static getFilledFields(today: string): Set<string> {
    try {
      const stored = localStorage.getItem(`${FILLED_FIELDS_KEY}-${today}`);
      return stored ? new Set(JSON.parse(stored)) : new Set();
    } catch {
      return new Set();
    }
  }

  private static saveFilledFields(today: string, fields: Set<string>): void {
    try {
      localStorage.setItem(`${FILLED_FIELDS_KEY}-${today}`, JSON.stringify([...fields]));
    } catch (error) {
      console.warn("Failed to save filled fields:", error);
    }
  }

  static async updatePlannerPoints(
    fieldName: string,
    hasValue: boolean
  ): Promise<GamificationResponse> {
    const today = new Date().toISOString().split("T")[0] as string;
    let currentData = GamificationApi.getLocalData(today) || this.getDefaultGamificationData();

    const filledFields = this.getFilledFields(today);
    const wasFieldFilled = filledFields.has(fieldName);

    let pointsChange = 0;

    if (hasValue && !wasFieldFilled) {
      pointsChange = 1;
      filledFields.add(fieldName);
    } else if (!hasValue && wasFieldFilled) {
      pointsChange = -1;
      filledFields.delete(fieldName);
    }

    if (pointsChange !== 0) {
      currentData = {
        ...currentData,
        points: Math.max(0, currentData.points + pointsChange),
        lastActivityDate: today,
        dailyProgress: {
          ...currentData.dailyProgress,
          plannerFieldsFilled: filledFields.size,
        },
      };

      currentData.level = this.calculateLevel(currentData.points);
      GamificationApi.saveLocalData(today, currentData);
      this.saveFilledFields(today, filledFields);
      window.dispatchEvent(new CustomEvent("togglesSaved"));
    }

    try {
      return await GamificationApi.updatePoints({
        points: pointsChange,
        source: "planner",
        date: today,
      });
    } catch (error) {
      console.warn("Failed to sync planner points to API, saved locally:", error);
      return { gamification: currentData, message: "Saved locally (offline)" };
    }
  }

  static async addPlannerPoints(hasValue: boolean): Promise<GamificationResponse> {
    return this.updatePlannerPoints("generic_field", hasValue);
  }

  static async updateDailyQuestionPoints(answer: string): Promise<GamificationResponse> {
    const today = new Date().toISOString().split("T")[0] as string;
    let currentData = GamificationApi.getLocalData(today) || this.getDefaultGamificationData();

    const hasAnswer = answer.trim().length > 0;
    const wasAnswered = currentData.dailyProgress.dailyQuestionAnswered;

    let pointsChange = 0;

    if (hasAnswer && !wasAnswered) {
      pointsChange = 3;
    } else if (!hasAnswer && wasAnswered) {
      pointsChange = -3;
    }

    if (pointsChange !== 0) {
      currentData = {
        ...currentData,
        points: Math.max(0, currentData.points + pointsChange),
        lastActivityDate: today,
        dailyProgress: {
          ...currentData.dailyProgress,
          dailyQuestionAnswered: hasAnswer,
        },
      };

      currentData.level = this.calculateLevel(currentData.points);
      GamificationApi.saveLocalData(today, currentData);
      window.dispatchEvent(new CustomEvent("togglesSaved"));
    }

    try {
      return await GamificationApi.updatePoints({
        points: pointsChange,
        source: "dailyQuestion",
        date: today,
      });
    } catch (error) {
      console.warn("Failed to sync daily question points to API, saved locally:", error);
      return { gamification: currentData, message: "Saved locally (offline)" };
    }
  }

  static async addDailyQuestionPoints(answer: string): Promise<GamificationResponse> {
    return this.updateDailyQuestionPoints(answer);
  }

  static async resetDailyProgress(): Promise<GamificationResponse> {
    const today = new Date().toISOString().split("T")[0] as string;
    const defaultData = this.getDefaultGamificationData();
    GamificationApi.saveLocalData(today, defaultData);
    localStorage.removeItem(`${FILLED_FIELDS_KEY}-${today}`);
    return { gamification: defaultData, message: "Daily progress reset" };
  }

  static recalculateFromPlannerData(planData: Record<string, unknown>): GamificationResponse {
    const today = new Date().toISOString().split("T")[0] as string;

    const planDate = (planData.date as string)?.split("T")[0];
    if (planDate !== today) {
      const currentData = GamificationApi.getLocalData(today) || this.getDefaultGamificationData();
      return { gamification: currentData, message: "Not today's data" };
    }

    const points = this.getPoints(planData);

    const filledFields = new Set<string>();
    const stringFields = [
      "excitedAbout",
      "dreamsJournal",
      "happyScale",
      "happyMoment",
      "gratefulFor",
    ];
    for (const field of stringFields) {
      const value = planData[field];
      if (typeof value === "string" && value.trim().length > 0) {
        filledFields.add(field);
      }
    }

    if (planData.sleep && typeof planData.sleep === "object") {
      const sleep = planData.sleep as { hours?: string; mood?: string };
      if ((sleep.hours?.trim().length ?? 0) > 0 || (sleep.mood?.trim().length ?? 0) > 0) {
        filledFields.add("sleep");
      }
    }

    const trackArrayItems = (arr: unknown[], fieldPrefix: string): void => {
      if (!Array.isArray(arr)) return;
      arr.forEach((item, index) => {
        if (typeof item === "object" && item !== null) {
          if ("text" in item) {
            const text = (item as { text?: string }).text;
            if (!isTextEmpty(text)) {
              filledFields.add(`${fieldPrefix}_${index}`);
            }
          } else if ("meal" in item) {
            const meal = (item as { meal?: string }).meal;
            if (!isTextEmpty(meal)) {
              filledFields.add(`${fieldPrefix}_${index}`);
            }
          }
        }
      });
    };

    if (Array.isArray(planData.mainThreeTodo)) {
      trackArrayItems(planData.mainThreeTodo, "mainThreeTodo");
    }
    if (Array.isArray(planData.dailyToDo)) {
      trackArrayItems(planData.dailyToDo, "dailyToDo");
    }
    if (Array.isArray(planData.breakfast)) {
      trackArrayItems(planData.breakfast, "breakfast");
    }
    if (Array.isArray(planData.lunch)) {
      trackArrayItems(planData.lunch, "lunch");
    }
    if (Array.isArray(planData.dinner)) {
      trackArrayItems(planData.dinner, "dinner");
    }

    if (typeof planData.waterLevel === "number" && planData.waterLevel > 0) {
      filledFields.add("waterLevel");
    }

    const booleanFields = ["exercise", "meditation", "relaxation"];
    for (const field of booleanFields) {
      if (planData[field] === true) {
        filledFields.add(field);
      }
    }

    let dailyQuestionAnswered = false;
    if (planData.dailyQuestion && typeof planData.dailyQuestion === "object") {
      const dq = planData.dailyQuestion as { answer?: string };
      if ((dq.answer?.trim().length ?? 0) > 0) {
        dailyQuestionAnswered = true;
        filledFields.add("dailyQuestion");
      }
    }

    const gamificationData: GamificationData = {
      points: Math.min(points, this.MAX_POINTS_PER_DAY),
      level: this.calculateLevel(Math.min(points, this.MAX_POINTS_PER_DAY)),
      streak: 0,
      lastActivityDate: points > 0 ? today : null,
      dailyProgress: {
        plannerFieldsFilled: filledFields.size,
        dailyQuestionAnswered,
      },
    };
    GamificationApi.saveLocalData(today, gamificationData);
    this.saveFilledFields(today, filledFields);
    window.dispatchEvent(new CustomEvent("togglesSaved"));
    return { gamification: gamificationData, message: "Recalculated from planner data" };
  }
}
export default GamificationService;
