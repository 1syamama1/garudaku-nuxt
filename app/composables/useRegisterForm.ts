interface ApiRegionalResponse<T> {
	status: boolean;
	message: string;
	data: Array<T>;
}

export const useRegisterForm = () => {
	const form = useState("form.register", () => ({
		avatar: "",
		fullname: "",
		email: "",
		username: "",
		password: "",
		passwordConfirmation: "",
		phoneCode: "+62",
		phoneNumber: "",
		gender: "",
		birthdate: "",
		province: "",
		city: "",
	}));

	const fetchProvinces = async () => {
		const response = await $fetch<ApiRegionalResponse<{ id: string; name: string }>>(
			"https://api-regional-indonesia.vercel.app/api/provinces"
		);
		if (!response.status) {
			return {
				success: false,
				message: response.message,
				data: [],
			};
		}
		return {
			success: true,
			message: response.message,
			data: response.data,
		};
	};

	const fetchCities = async (provinceId: string) => {
		const response = await $fetch<ApiRegionalResponse<{ id: string; provinceId: string; name: string }>>(
			`https://api-regional-indonesia.vercel.app/api/cities/${provinceId}`
		);
		if (!response.status) {
			return {
				success: false,
				message: response.message,
				data: [],
			};
		}
		return {
			success: true,
			message: response.message,
			data: response.data,
		};
	};

	const fetchDistricts = async (cityId: string) => {
		const response = await $fetch<ApiRegionalResponse<{ id: string; cityId: string; name: string }>>(
			`https://api-regional-indonesia.vercel.app/api/districts/${cityId}`
		);
		if (!response.status) {
			return {
				success: false,
				message: response.message,
				data: [],
			};
		}
		return {
			success: true,
			message: response.message,
			data: response.data,
		};
	};

	const fetchVillages = async (districtId: string) => {
		const response = await $fetch<ApiRegionalResponse<{ id: string; districtId: string; name: string }>>(
			`https://api-regional-indonesia.vercel.app/api/villages/${districtId}`
		);
		if (!response.status) {
			return {
				success: false,
				message: response.message,
				data: [],
			};
		}
		return {
			success: true,
			message: response.message,
			data: response.data,
		};
	};

	return {
		form,

		fetchProvinces,
		fetchCities,
		fetchDistricts,
		fetchVillages,
	};
};
