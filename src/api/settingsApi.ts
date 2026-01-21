import Api from "./api";
import type {
  UpdateProfileCredentials,
  UpdatePasswordCredentials,
  UpdateProfileResponse,
  UpdatePasswordResponse,
} from "./types";
import { getPersistedUserEmail } from "@/utils/persistedAuth";

const SettingsApi = {
  updateProfile: async (credentials: UpdateProfileCredentials): Promise<UpdateProfileResponse> => {
    const email = getPersistedUserEmail() || "";
    const url = "/users/me";
    const method = "PUT";

    let dob: string | undefined;
    if (credentials.dateOfBirth) {
      const { day, month, year } = credentials.dateOfBirth;
      const monthNum = isNaN(Number(month)) ? getMonthNumber(month) : Number(month);
      dob = `${year}-${String(monthNum).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    }

    const response = await Api.request<{ _id: string; name: string; email: string; dob?: string }>({
      url,
      method,
      data: {
        email,
        name: credentials.name || "",
        dob,
      },
    });

    return {
      user: {
        id: response._id,
        _id: response._id,
        name: response.name,
        email: response.email,
      },
      message: "Profile updated successfully",
    };
  },

  updatePassword: async (
    credentials: UpdatePasswordCredentials
  ): Promise<UpdatePasswordResponse> => {
    const email = getPersistedUserEmail() || "";
    const url = "/users/me";
    const method = "PUT";

    try {
      await Api.request({
        url,
        method,
        data: {
          email,
          name: "",
          password: credentials.currentPassword,
          newPassword: credentials.newPassword,
        },
      });

      return { message: "Password updated successfully" };
    } catch (error: unknown) {
      const apiError = error as { message?: string; status?: number };

      if (apiError.status === 401) {
        throw {
          message: apiError.message || "Please enter the correct current password",
          status: 401,
        };
      }
      throw error;
    }
  },

  fetchSettings: async (): Promise<Record<string, unknown>> => {
    const url = "/settings";
    const method = "GET";

    return Api.request({ url, method, publicApi: true });
  },
};

function getMonthNumber(monthName: string): number {
  const months: Record<string, number> = {
    January: 1,
    February: 2,
    March: 3,
    April: 4,
    May: 5,
    June: 6,
    July: 7,
    August: 8,
    September: 9,
    October: 10,
    November: 11,
    December: 12,
  };
  return months[monthName] || 1;
}

export default SettingsApi;
