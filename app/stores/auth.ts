import { defineStore } from "pinia";

export interface AuthInfo {
	accessToken: string | null;
	expiresIn: number | null;
	user: UserInfo | null;
}

export const useAuthStore = defineStore(
	"auth",
	() => {
		const user = useUserStore();

		const accessToken = ref<string | null>(null);
		const expiresIn = ref<number | null>(null);

		const login = async (credentials: { username: string; password: string }) => {
			await new Promise(resolve => setTimeout(resolve, 1000));

			accessToken.value = "token";
			expiresIn.value = 24 * 60 * 60 * 1000;

			user.setUser({
				id: "1",
				avatar: "https://example.com/avatar.jpg",
				name: "John Doe",
				username: credentials.username,
				email: "johndoe@gmail.com",
				phoneCode: "+1",
				phoneNumber: "1234567890",
				gender: "male",
				dob: "1990-01-01",
				province: "California",
				city: "Los Angeles",
			});

			return {
				accessToken: accessToken.value,
				expiresIn: expiresIn.value,
				user: {
					id: "1",
					avatar: "https://example.com/avatar.jpg",
					name: "John Doe",
					username: credentials.username,
					email: "johndoe@gmail.com",
					phoneCode: "+1",
					phoneNumber: "1234567890",
					gender: "male",
					dob: "1990-01-01",
					province: "California",
					city: "Los Angeles",
				},
			};
		};

		const register = async (credentials: { username: string; password: string }) => {
			await new Promise(resolve => setTimeout(resolve, 1000));

			accessToken.value = "token";
			expiresIn.value = 24 * 60 * 60 * 1000;

			user.setUser({
				id: "1",
				avatar: "https://example.com/avatar.jpg",
				name: "John Doe",
				username: credentials.username,
				email: "johndoe@gmail.com",
				phoneCode: "+1",
				phoneNumber: "1234567890",
				gender: "male",
				dob: "1990-01-01",
				province: "California",
				city: "Los Angeles",
			});

			return {
				accessToken: accessToken.value,
				expiresIn: expiresIn.value,
				user: {
					id: "1",
					avatar: "https://example.com/avatar.jpg",
					name: "John Doe",
					username: credentials.username,
					email: "johndoe@gmail.com",
					phoneCode: "+1",
					phoneNumber: "1234567890",
					gender: "male",
					dob: "1990-01-01",
					province: "California",
					city: "Los Angeles",
				},
			};
		};

		const logout = async () => {
			await new Promise(resolve => setTimeout(resolve, 1000));

			accessToken.value = null;
			expiresIn.value = null;

			user.clearUser();
		};

		return {
			accessToken,
			expiresIn,

			login,
			register,
			logout,
		};
	},
	{
		persist: true,
	}
);
