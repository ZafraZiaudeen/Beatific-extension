import AuthApi from "../api/authApi";
import type { LoginCredentials, LoginResponse, RegisterCredentials } from "@/api/types";

class AuthService {
    static async login(credentials: LoginCredentials): Promise<LoginResponse> {
        const data = await AuthApi.login(credentials);
        return {
            user: data.user,
            token: data.token,
        };
    }

    static async register(credentials: RegisterCredentials): Promise<LoginResponse> {
        return await AuthApi.register(credentials);
    }

    static async fetchProfile(): Promise<LoginResponse> {
        return await AuthApi.fetchProfile();
    }

    static async logout(): Promise<void> {
        await AuthApi.logout();
    }
}

export default AuthService;
