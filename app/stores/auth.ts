import { defineStore } from "pinia";

interface LoginRequest {
	username: string;
	password: string;
	platform: "desktop" | "mobile";
	userAgent: string;
}

interface LoginResponse {
	token_type: string;
	access_token: string;
	refresh_token: string;
	expires_in: number;
}

interface RegisterRequest {
	fullname: string;
	email: string;
	username: string;
	password: string;
	passwordConfirmation: string;
	phone: string;
	gender: string;
	birthdate: string;
	province: string;
	city: string;
	isMobile: boolean;
	platform: "desktop" | "mobile";
	userAgent: string;
}

interface RegisterResponse {
	token_type: string;
	access_token: string;
	expires_in: number;
}

export interface AuthInfo {
	tokenType: string | null;
	accessToken: string | null;
	expiresIn: number | null;
	refreshToken: string | null;
}

export const useAuthStore = defineStore(
	"auth",
	() => {
		const user = useUserStore();

		const tokenType = ref<string | null>(null);
		const accessToken = ref<string | null>(null);
		const refreshToken = ref<string | null>(null);
		const expiresIn = ref<number | null>(null);

		const login = async (credentials: LoginRequest) => {
			const response = await $fetch<ApiResponse<LoginResponse>>("/api/auth/login", {
				method: "POST",
				body: credentials,
			});

			if (!response.success) {
				throw Error(response.message || "Unknown error");
			}

			const data = response.data as LoginResponse;

			tokenType.value = data.token_type;
			accessToken.value = data.access_token;
			refreshToken.value = data.refresh_token;
			expiresIn.value = data.expires_in;

			// Fetch User
			await user.fetchUser();

			return {
				tokenType: tokenType.value,
				accessToken: accessToken.value,
				expiresIn: expiresIn.value,
			};
		};

		const register = async (data: RegisterRequest) => {
			const response = await $fetch<ApiResponse<RegisterResponse>>("/api/auth/register", {
				method: "POST",
				body: data,
			});

			if (!response.success) {
				throw new Error(response.message);
			}

			return response;

			// return login({
			// 	username: data.username,
			// 	password: data.password,
			// 	platform: data.platform,
			// 	userAgent: data.userAgent,
			// });
		};

		const logout = async () => {
			await $fetch<ApiResponse<void>>("/api/auth/logout", {
				method: "POST",
				headers: {
					Authorization: `Bearer ${accessToken.value}`,
				},
			});

			tokenType.value = null;
			accessToken.value = null;
			refreshToken.value = null;
			expiresIn.value = null;

			user.clearUser();
		};

		return {
			accessToken,
			expiresIn,
			refreshToken,

			login,
			register,
			logout,
		};
	},
	{
		persist: true,
	}
);
