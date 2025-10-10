import { defineStore } from "pinia";

export interface UserInfo {
	id: string | null;
	avatar: string | null;
	name: string | null;
	username: string | null;
	email: string | null;
	phoneCode: string | null;
	phoneNumber: string | null;
	gender: string | null;
	dob: string | null;
	province: string | null;
	city: string | null;
}

export const useUserStore = defineStore(
	"user",
	() => {
		const auth = useAuthStore();

		const id = ref<string | null>(null);
		const avatar = ref<string | null>(null);
		const name = ref<string | null>(null);
		const username = ref<string | null>(null);
		const email = ref<string | null>(null);
		const phoneCode = ref<string | null>(null);
		const phoneNumber = ref<string | null>(null);
		const gender = ref<string | null>(null);
		const dob = ref<string | null>(null);
		const province = ref<string | null>(null);
		const city = ref<string | null>(null);
		const balance = ref<number | null>(null);

		const isAuthenticated = computed(() => {
			if (!auth.accessToken) return false;
			if (!auth.expiresIn) return false;

			return true;
		});

		const fetchUser = async () => {
			try {
				const response = await $fetch<UserInfo>("/api/user");
				setUser(response);
			} catch (error) {
				console.error("Failed to fetch user:", error);
			}
		};

		const setUser = (userData: UserInfo) => {
			id.value = userData.id ?? null;
			avatar.value = userData.avatar ?? null;
			name.value = userData.name ?? null;
			username.value = userData.username ?? null;
			email.value = userData.email ?? null;
			phoneCode.value = userData.phoneCode ?? null;
			phoneNumber.value = userData.phoneNumber ?? null;
			gender.value = userData.gender ?? null;
			dob.value = userData.dob ?? null;
			province.value = userData.province ?? null;
			city.value = userData.city ?? null;
		};

		const setBalance = (amount: number) => {
			balance.value = amount;
		};

		const clearUser = () => {
			id.value = null;
			avatar.value = null;
			name.value = null;
			username.value = null;
			email.value = null;
			phoneCode.value = null;
			phoneNumber.value = null;
			gender.value = null;
			dob.value = null;
			province.value = null;
			city.value = null;
			balance.value = null;
		};

		return {
			// State
			id,
			avatar,
			name,
			username,
			email,
			phoneCode,
			phoneNumber,
			gender,
			dob,
			province,
			city,
			balance,

			isAuthenticated,

			// Actions
			fetchUser,
			clearUser,
			setUser,
			setBalance,
		};
	},
	{
		persist: true,
	}
);
