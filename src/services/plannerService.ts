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
        // Get existing local data and merge with new changes
        const existingLocal = PlannerApi.getLocalData(date);
        const mergedData = { ...existingLocal, ...planData, date } as PlannerData;
        
        // Always save locally first (optimistic update)
        PlannerApi.saveLocalData(date, mergedData);

        // Send the full merged data to the API
        const data = await PlannerApi.save(date, mergedData);
        return data;
    }

    static async updateField(
        date: string,
        field: string,
        value: unknown
    ): Promise<PlannerResponse> {
        // Get existing local data and update the field
        const existingLocal = PlannerApi.getLocalData(date) || ({} as PlannerData);
        Object.assign(existingLocal, { [field]: value });
        
        // Save locally first (optimistic update)
        PlannerApi.saveLocalData(date, existingLocal);

        // Send to API
        const data = await PlannerApi.updateField(date, field, value);
        return data;
    }

    static async autoSave(
        date: string,
        planData: Partial<PlannerData>
    ): Promise<PlannerResponse> {
        // Get existing local data and merge with new changes
        const existingLocal = PlannerApi.getLocalData(date);
        const mergedData = { ...existingLocal, ...planData, date } as PlannerData;
        
        // Always save locally first (optimistic update)
        PlannerApi.saveLocalData(date, mergedData);

        // Send the full merged data to the API
        const data = await PlannerApi.save(date, mergedData);
        return data;
    }
}

export default PlannerService;
