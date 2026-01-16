import Api from "./api";

export interface GamificationData {
    points: number;
    level: number;
    streak: number;
    lastActivityDate: string | null;
    dailyProgress: {
        plannerFieldsFilled: number;
        dailyQuestionAnswered: boolean;
    };
}

export interface GamificationResponse {
    gamification: GamificationData;
    message?: string;
}

export interface UpdatePointsRequest {
    points: number;
    source: "planner" | "dailyQuestion";
    date: string;
}

const STORAGE_KEY = "gamification-data";

const calculateLevel = (points: number): number => {
    const total = 30; 
    const progress = (points / total) * 100;

    if (progress >= 83) return 6;
    if (progress >= 66.4) return 5;
    if (progress >= 49.8) return 4;
    if (progress >= 33.2) return 3;
    if (progress >= 16.6) return 2;
    return 1;
};

const saveLocalGamificationData = (date: string, data: GamificationData): void => {
    try {
        localStorage.setItem(`${STORAGE_KEY}-${date}`, JSON.stringify(data));
        localStorage.setItem(`gamification-points-${date}`, String(data.points));
    } catch (error) {
        console.warn("Failed to save gamification data to localStorage:", error);
    }
};

const getDefaultGamificationData = (): GamificationData => ({
    points: 0,
    level: 1,
    streak: 0,
    lastActivityDate: null,
    dailyProgress: {
        plannerFieldsFilled: 0,
        dailyQuestionAnswered: false,
    },
});

const GamificationApi = {
    getLocalData: (date: string): GamificationData | null => {
        try {
            const stored = localStorage.getItem(`${STORAGE_KEY}-${date}`);
            return stored ? JSON.parse(stored) : null;
        } catch {
            return null;
        }
    },

    saveLocalData: saveLocalGamificationData,

    fetch: async (date: string): Promise<GamificationResponse> => {
        try {
            const url = "/users/me";
            const method = "GET";

            const userProfile = await Api.request<{ points: number }>({ url, method });

            const localData = GamificationApi.getLocalData(date) || getDefaultGamificationData();

            const gamificationData: GamificationData = {
                ...localData,
                points: userProfile.points || 0,
                level: calculateLevel(userProfile.points || 0),
            };

            saveLocalGamificationData(date, gamificationData);
            return { gamification: gamificationData };
        } catch {
            const localData = GamificationApi.getLocalData(date);
            if (localData) {
                return { gamification: localData, message: "Loaded from local storage" };
            }
            return {
                gamification: getDefaultGamificationData(),
                message: "Using default values",
            };
        }
    },

    updatePoints: async (request: UpdatePointsRequest): Promise<GamificationResponse> => {
        const localData = GamificationApi.getLocalData(request.date) || getDefaultGamificationData();

        const updatedData: GamificationData = {
            ...localData,
            points: localData.points + request.points,
            lastActivityDate: request.date,
            dailyProgress: {
                ...localData.dailyProgress,
                plannerFieldsFilled:
                    request.source === "planner"
                        ? localData.dailyProgress.plannerFieldsFilled + 1
                        : localData.dailyProgress.plannerFieldsFilled,
                dailyQuestionAnswered:
                    request.source === "dailyQuestion"
                        ? true
                        : localData.dailyProgress.dailyQuestionAnswered,
            },
        };

        updatedData.level = calculateLevel(updatedData.points);
        saveLocalGamificationData(request.date, updatedData);

        return { gamification: updatedData, message: "Updated locally" };
    },

    
    sync: async (date: string, data: Partial<GamificationData>): Promise<GamificationResponse> => {
        const localData = GamificationApi.getLocalData(date) || getDefaultGamificationData();
        const mergedData = { ...localData, ...data };
        saveLocalGamificationData(date, mergedData);
        return { gamification: mergedData, message: "Synced locally" };
    },
};

export default GamificationApi;
