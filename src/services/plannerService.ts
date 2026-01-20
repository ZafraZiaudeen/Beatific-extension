import PlannerApi from "../api/plannerApi";
import type { PlannerData, PlannerResponse } from "@/api/types";


class PlannerService {
    static async fetchToday(): Promise<PlannerResponse> {
        try {
            const data = await PlannerApi.fetchToday();
            return data;
        } catch (error) {
            const today = new Date().toISOString().split("T")[0] as string;
            const localData = PlannerApi.getLocalData(today);
            if (localData) {
                return { planner: localData, message: "Loaded from local storage" };
            }
            throw error;
        }
    }

    static async fetchByDate(date: string): Promise<PlannerResponse> {
        try {
            const data = await PlannerApi.fetchByDate(date);
            return data;
        } catch (error) {
            const localData = PlannerApi.getLocalData(date);
            if (localData) {
                return { planner: localData, message: "Loaded from local storage" };
            }
            throw error;
        }
    }

    static async save(
        date: string,
        planData: Partial<PlannerData>
    ): Promise<PlannerResponse> {
        try {
            // Optimistic update locally
            const existingLocal = PlannerApi.getLocalData(date);
            const mergedData = { ...existingLocal, ...planData, date } as PlannerData;
            PlannerApi.saveLocalData(date, mergedData);

            const data = await PlannerApi.save(date, planData);
            return data;
        } catch (error) {
            console.warn("Failed to sync planner to API, saved locally:", error);
            const localData = PlannerApi.getLocalData(date);
            if (localData) {
                return { planner: localData, message: "Saved locally (offline)" };
            }
            throw error;
        }
    }

    static async updateField(
        date: string,
        field: string,
        value: unknown
    ): Promise<PlannerResponse> {
        try {
            // Optimistic update locally
            const existingLocal =
                PlannerApi.getLocalData(date) || ({} as PlannerData);
            Object.assign(existingLocal, { [field]: value });
            PlannerApi.saveLocalData(date, existingLocal);

            const data = await PlannerApi.updateField(date, field, value);
            return data;
        } catch (error) {
            console.warn("Failed to sync field update to API, saved locally:", error);
            const localData = PlannerApi.getLocalData(date);
            if (localData) {
                return { planner: localData, message: "Updated locally (offline)" };
            }
            throw error;
        }
    }

    static async autoSave(
        date: string,
        planData: Partial<PlannerData>
    ): Promise<PlannerResponse> {
        try {
            // Optimistic update locally
            const existingLocal = PlannerApi.getLocalData(date);
            const mergedData = { ...existingLocal, ...planData, date } as PlannerData;
            PlannerApi.saveLocalData(date, mergedData);

            const data = await PlannerApi.save(date, planData);
            return data;
        } catch (error) {
            console.warn("Auto-save to API failed, data preserved locally");
            const localData = PlannerApi.getLocalData(date);
            if (localData) {
                return { planner: localData, message: "Auto-saved locally" };
            }
            throw error;
        }
    }
}

export default PlannerService;
