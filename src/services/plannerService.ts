import PlannerApi from "../api/plannerApi";
import type { PlannerData, PlannerResponse } from "@/api/types";
import {
  isOnline,
  initializeOfflineSync,
  getFieldTimestamps,
  saveFieldTimestamp,
} from "@/utils/offlineSync";

class PlannerService {
  private static onlineCallback: (() => void) | null = null;
  private static offlineCallback: (() => void) | null = null;
  private static cleanupFn: (() => void) | null = null;

  static initializeSync(onOnline?: () => void, onOffline?: () => void): () => void {
    PlannerService.onlineCallback = onOnline || null;
    PlannerService.offlineCallback = onOffline || null;

    const cleanup = initializeOfflineSync(
      () => {
        console.log("Device back online, triggering sync...");
        PlannerService.syncPendingChanges()
          .then((results) => {
            console.log("Sync results:", results);
          })
          .catch((error) => {
            console.error("Sync failed:", error);
          })
          .finally(() => {
            if (PlannerService.onlineCallback) {
              PlannerService.onlineCallback();
            }
          });
      },
      () => {
        console.log(" Device went offline");
        if (PlannerService.offlineCallback) {
          PlannerService.offlineCallback();
        }
      }
    );

    PlannerService.cleanupFn = cleanup;
    return cleanup;
  }

  static cleanup(): void {
    if (PlannerService.cleanupFn) {
      PlannerService.cleanupFn();
      PlannerService.cleanupFn = null;
    }
  }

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

  static async save(date: string, planData: Partial<PlannerData>): Promise<PlannerResponse> {
    Object.keys(planData).forEach((field) => {
      saveFieldTimestamp(date, field);
    });

    const existingLocal = PlannerApi.getLocalData(date);
    const mergedData = { ...existingLocal, ...planData, date } as PlannerData;

    PlannerApi.saveLocalData(date, mergedData);

    const data = await PlannerApi.save(date, mergedData);
    return data;
  }
  static async updateField(date: string, field: string, value: unknown): Promise<PlannerResponse> {
    saveFieldTimestamp(date, field);

    const existingLocal = PlannerApi.getLocalData(date) || ({} as PlannerData);
    Object.assign(existingLocal, { [field]: value });

    PlannerApi.saveLocalData(date, existingLocal);

    const data = await PlannerApi.updateField(date, field, value);
    return data;
  }

  static async autoSave(date: string, planData: Partial<PlannerData>): Promise<PlannerResponse> {
    Object.keys(planData).forEach((field) => {
      saveFieldTimestamp(date, field);
    });

    const existingLocal = PlannerApi.getLocalData(date);
    const mergedData = { ...existingLocal, ...planData, date } as PlannerData;
    PlannerApi.saveLocalData(date, mergedData);

    const data = await PlannerApi.save(date, mergedData);
    return data;
  }

  static async syncPendingChanges(): Promise<{ success: string[]; failed: string[] }> {
    return PlannerApi.syncPendingChanges();
  }

  static hasPendingChanges(date?: string): boolean {
    return PlannerApi.hasPendingChanges(date);
  }

  static getPendingChangesCount(): number {
    return PlannerApi.getPendingChangesCount();
  }

  static isOnline(): boolean {
    return isOnline();
  }

  static getFieldTimestamps(date: string): Record<string, number> {
    return getFieldTimestamps(date);
  }
}

export default PlannerService;
