import { FrontApiResponse } from "~~/server/types/api-response";

interface LoginRequest {
	username: string;
	password: string;
	platform?: string;
	userAgent?: string;
}

interface LoginResponse {
	token_type: string;
	access_token: string;
	refresh_token: string;
	expires_in: number;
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

	const response = await $fetch<LoginResponse & { error?: string; error_description?: string; message?: string }>(`/oauth/token`, {
		baseURL: config.api.baseURL,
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

	const session = await useSession(event, {
		name: config.session.name,
		password: config.session.password,
	});

	const updateLastLogin = $fetch<FrontApiResponse>("/api/v1/users/lastlogin/update", {
		baseURL: config.api.baseURL,
		method: "POST",
		headers: {
			Authorization: `Bearer ${response.access_token}`,
		},
		body: {
			login_ip: getRequestIP(event) || "127.0.0.1",
			platform: body.platform,
			user_agent: body.userAgent,
			session: session.id,
			domain: getRequestHost(event),
		},
	});

	event.waitUntil(updateLastLogin);

	return {
		success: true,
		data: response,
		message: "Login successful",
	};
});
