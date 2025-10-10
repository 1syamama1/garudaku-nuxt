import { FrontApiResponse } from "~~/server/types/api-response";

export default defineEventHandler(async event => {
	const config = useRuntimeConfig(event);

	const authHeader = getRequestHeader(event, "Authorization");
	if (!authHeader) {
		setResponseStatus(event, 401);

		return {
			success: false,
			message: "Unauthorized",
		};
	}

	const response = await $fetch<FrontApiResponse>(`${config.api.baseURL}/api/v1/users/me`, {
		ignoreResponseError: true,
		headers: {
			"Content-Type": "application/json",
			Accept: "application/json",
			Authorization: authHeader,
		},
	});

	console.log(response);

	if (!response.success) {
		setResponseStatus(event, 401);

		return {
			success: false,
			message: response.message,
		};
	}

	if (!response || !response.data || !response.data.profile) {
		setResponseStatus(event, 401);

		return {
			success: false,
			message: "Profile user tidak ditemukan",
		};
	}

	return {
		success: true,
		data: response.data.profile,
	};
});
