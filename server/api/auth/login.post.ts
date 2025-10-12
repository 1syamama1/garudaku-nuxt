import { FrontApiResponse } from "~~/server/types/api-response";

interface LoginRequest {
	username: string;
	password: string;
}

export default defineEventHandler(async event => {
	const config = useRuntimeConfig(event);

	const body = await readBody<LoginRequest>(event);

	if (!body.username || !body.password) {
		setResponseStatus(event, 400);

		return {
			success: false,
			message: "Invalid request",
		};
	}

	const response = await $fetch<FrontApiResponse & { error?: string; error_description?: string }>(`${config.api.baseURL}/oauth/token`, {
		ignoreResponseError: true,
		method: "POST",
		body: JSON.stringify({
			grant_type: "password",
			client_id: config.api.passwordID,
			client_secret: config.api.passwordSecret,
			username: body.username.toLowerCase(),
			password: body.password,
			scope: "",
		}),
	});

	if (response?.error) {
		setResponseStatus(event, 401);

		return {
			success: false,
			message: response.error_description || response.error || response.message,
		};
	}

	return {
		success: true,
		data: response,
		message: "Login successful",
	};
});
