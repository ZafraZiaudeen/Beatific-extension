import SettingsApi from "../api/settingsApi";
import type {
    UpdateProfileCredentials,
    UpdatePasswordCredentials,
    UpdateProfileResponse,
    UpdatePasswordResponse,
} from "@/api/types";

class SettingsService {
    static async updateProfile(
        credentials: UpdateProfileCredentials
    ): Promise<UpdateProfileResponse> {
        return await SettingsApi.updateProfile(credentials);
    }

    static async updatePassword(
        credentials: UpdatePasswordCredentials
    ): Promise<UpdatePasswordResponse> {
        return await SettingsApi.updatePassword(credentials);
    }
}

export default SettingsService;
