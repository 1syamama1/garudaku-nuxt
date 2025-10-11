import { FrontApiResponse } from "~~/server/types/api-response";

interface RegisterRequest {
	avatar: string;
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
}

export default defineEventHandler(async event => {
	const config = useRuntimeConfig(event);

	const body = await readBody<RegisterRequest>(event);

	if (!body.username || !body.password) {
		setResponseStatus(event, 400);
		return {
			success: false,
			message: "Invalid request",
		};
	}

	if (body.password !== body.passwordConfirmation) {
		setResponseStatus(event, 400);
		return {
			success: false,
			message: "Passwords do not match",
		};
	}

	const response = await $fetch<FrontApiResponse>(`${config.api.baseURL}/api/v1/users/registration`, {
		ignoreResponseError: true,
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${config.api.clientToken}`,
		},
		body: {
			username: body.username,
			password: body.password,
			password_confirmation: body.passwordConfirmation,
			fullname: body.fullname,
			email: body.email,
			telephone: body.phone,
			gender: body.gender,
			birth_date: body.birthdate,
			province: body.province,
			city: body.city,
			signup_ip: getRequestIP(event) || "127.0.0.1",
			is_mobile: +body.isMobile,
		},
	});

	if (!response.success) {
		setResponseStatus(event, 400);

		return {
			success: false,
			data: response.errors,
			message: response.message,
		};
	}

	return {
		success: true,
		data: response.data.profile,
		message: "Registration successful",
	};
});
