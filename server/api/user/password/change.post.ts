import { FrontApiResponse } from "~~/server/types/api-response";

export default defineEventHandler(async event => {
	try {
		const config = useRuntimeConfig(event);

		// Untuk POST request, ambil dari body
		const body = await readBody(event);

		// Extract password data from request body
		const oldPassword = body.old_password;
		const newPassword = body.new_password;
		const confirmPassword = body.confirm_password;

		const authHeader = getRequestHeader(event, "Authorization");
		if (!authHeader) {
			setResponseStatus(event, 401);

			return {
				success: false,
				message: "Unauthorized",
			};
		}

		// Make request to external API
		const response = await $fetch<FrontApiResponse>(`/api/v1/users/password/update`, {
			baseURL: config.api.baseURL,
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: authHeader,
				Secret: "anothersupersecret",
			},
			body: {
				old_password: oldPassword,
				password: newPassword,
				password_confirmation: confirmPassword,
			},
		});

		if (!response.success) {
			console.log("❌ API returned error:", response.message);
			setResponseStatus(event, 400);

			return {
				success: false,
				message: response.message,
			};
		}

		// Return the response data
		return {
			success: true,
			data: response.data,
		};
	} catch (error: any) {
		console.error("❌ API Error - change password:", error.data);
		console.error("Error message:", error.message);
		console.error("Error status:", error.statusCode);

		return {
			success: false,
			message: error.data.message || "Internal Server Error",
			errors: error.data.errors || null,
		};
	}
});
