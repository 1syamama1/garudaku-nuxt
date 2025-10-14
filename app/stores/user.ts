import { defineStore } from "pinia";

export interface UserInfo {
	id: number;
	avatar: string;
	fullname: string;
	username: string;
	email: string;
	phoneCode: string;
	phoneNumber: string;
	gender: string;
	birthdate: string;
	province: string;
	city: string;
	address: string;
	isVerified: boolean;
	hideAge: boolean;
	hideBirthdate: boolean;
	hideProvince: boolean;
	hideCity: boolean;
}

interface UpdateProfileRequest {
	fullname: string;
	birth_date: string;
	gender: string;
	telephone: string;
	province: string;
	city: string;
	address: string;
	hide_age: boolean;
	hide_birth_date: boolean;
	hide_province: boolean;
	hide_city: boolean;
	enable_notification: boolean;
}

interface ChangePasswordRequest {
	old_password: string;
	new_password: string;
	confirm_password: string;
}

export const useUserStore = defineStore(
	"user",
	() => {
		const auth = useAuthStore();

		const id = ref<number>(0);
		const avatar = ref<string>("");
		const fullname = ref<string>("");
		const username = ref<string>("");
		const email = ref<string>("");
		const phoneCode = ref<string>("");
		const phoneNumber = ref<string>("");
		const gender = ref<string>("");
		const birthdate = ref<string>("");
		const province = ref<string>("");
		const city = ref<string>("");
		const address = ref<string>("");
		const balance = ref<number>(0);
		const hideAge = ref<boolean>(false);
		const hideBirthdate = ref<boolean>(false);
		const hideProvince = ref<boolean>(false);
		const hideCity = ref<boolean>(false);
		const enableNotification = ref<boolean>(false);

		const isAuthenticated = computed(() => {
			if (!auth.accessToken) return false;
			if (!auth.expiresIn) return false;

			return true;
		});

		const fetchUser = async () => {
			try {
				const response = await $fetch<ApiResponse<any>>("/api/user/me", {
					headers: {
						Authorization: `Bearer ${auth.accessToken}`,
					},
				});

				// console.log(response.data);

				setUser({
					id: response.data.id,
					avatar: response.data.user_pic,
					fullname: response.data.fullname,
					username: response.data.username,
					email: response.data.email,
					phoneCode: "+62",
					phoneNumber: response.data.phone.replace("+62", ""),
					gender: response.data.gender,
					birthdate: response.data.birthdate,
					province: response.data.province,
					city: response.data.city,
					address: response.data.user_address,
					isVerified: !!response.data.isverified,
					hideAge: !!response.data.user_hide_age,
					hideBirthdate: !!response.data.user_hide_birth_date,
					hideProvince: !!response.data.user_hide_province,
					hideCity: !!response.data.user_hide_city,
				});
				setBalance(0);
			} catch (error) {
				console.error("Failed to fetch user:", error);
			}
		};

		const updateProfile = async (data: UpdateProfileRequest) => {
			try {
				const response = await $fetch<ApiResponse<UserInfo>>("/api/user/profile/update", {
					method: "POST",
					headers: {
						Authorization: `Bearer ${auth.accessToken}`,
					},
					body: data,
				});

				if (response.success) {
					await fetchUser();
				}

				return response;
			} catch (error) {
				console.error("Failed to update user profile:", error);

				return {
					success: false,
					message: "Failed to update user profile",
					data: error,
				};
			}
		};

		const changePassword = async (data: ChangePasswordRequest) => {
			try {
				const response = await $fetch<ApiResponse<UserInfo>>("/api/user/password/change", {
					method: "POST",
					headers: {
						Authorization: `Bearer ${auth.accessToken}`,
					},
					body: data,
				});

				return response;
			} catch (error) {
				console.error("Failed to update user password:", error);

				return {
					success: false,
					message: "Failed to update user password",
					data: error,
				};
			}
		};

		const setUser = (userData: UserInfo) => {
			id.value = userData.id;
			avatar.value = userData.avatar;
			fullname.value = userData.fullname ?? userData.username;
			username.value = userData.username;
			email.value = userData.email;
			phoneCode.value = userData.phoneCode;
			phoneNumber.value = userData.phoneNumber;
			gender.value = userData.gender;
			birthdate.value = userData.birthdate;
			province.value = userData.province;
			city.value = userData.city;
			address.value = userData.address;
			hideAge.value = userData.hideAge;
			hideBirthdate.value = userData.hideBirthdate;
			hideProvince.value = userData.hideProvince;
			hideCity.value = userData.hideCity;
		};

		const setBalance = (amount: number) => {
			balance.value = amount;
		};

		const toggleNotification = () => {
			enableNotification.value = !enableNotification.value;
		};

		const clearUser = () => {
			id.value = 0;
			avatar.value = "";
			fullname.value = "";
			username.value = "";
			email.value = "";
			phoneCode.value = "";
			phoneNumber.value = "";
			gender.value = "";
			birthdate.value = "";
			province.value = "";
			city.value = "";
			address.value = "";
			balance.value = 0;
			hideAge.value = false;
			hideBirthdate.value = false;
			hideProvince.value = false;
			hideCity.value = false;
			enableNotification.value = false;
		};

		return {
			// State
			id,
			avatar,
			fullname,
			username,
			email,
			phoneCode,
			phoneNumber,
			gender,
			birthdate,
			province,
			city,
			balance,
			address,
			hideAge,
			hideBirthdate,
			hideProvince,
			hideCity,
			isAuthenticated,

			// API
			fetchUser,
			updateProfile,
			changePassword,

			// Actions
			clearUser,
			setUser,
			setBalance,
			toggleNotification,
		};
	},
	{
		persist: true,
	}
);
