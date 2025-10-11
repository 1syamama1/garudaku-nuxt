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

	await $fetch<FrontApiResponse>(`${config.api.baseURL}/api/v1/users/logout`, {
		ignoreResponseError: true,
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Accept: "application/json",
			Authorization: authHeader,
		},
	});

	return {
		success: true,
		message: "Logout successful",
	};
});
