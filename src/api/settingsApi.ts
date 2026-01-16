import Api from "./api";
import type {
    UpdateProfileCredentials,
    UpdatePasswordCredentials,
    UpdateProfileResponse,
    UpdatePasswordResponse,
} from "./types";

const SettingsApi = {
    updateProfile: async (credentials: UpdateProfileCredentials): Promise<UpdateProfileResponse> => {
        const url = "/users/me";
        const method = "PUT";

        const response = await Api.request<{ _id: string; name: string; email: string }>({
            url,
            method,
            data: credentials,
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

    updatePassword: async (credentials: UpdatePasswordCredentials): Promise<UpdatePasswordResponse> => {
        // Backend uses PUT /users for password changes
        const userStr = localStorage.getItem("user");
        let email = "";
        if (userStr) {
            try {
                const user = JSON.parse(userStr);
                email = user.email;
            } catch {
                // ignore
            }
        }

        const url = "/users";
        const method = "PUT";

        await Api.request({
            url,
            method,
            data: {
                email,
                name: "", 
                password: credentials.newPassword,
            },
        });

        return { message: "Password updated successfully" };
    },

    fetchSettings: async (): Promise<Record<string, unknown>> => {
        const url = "/settings";
        const method = "GET";

        return Api.request({ url, method, publicApi: true });
    },
};

export default SettingsApi;
