import { FrontApiResponse } from "~~/server/types/api-response";

export default defineEventHandler(async event => {
	try {
		const config = useRuntimeConfig(event);

		// Untuk POST request, ambil dari body
		const body = await readBody(event);
		const tournamentId = body.tournamentId;

		const authHeader = getRequestHeader(event, "Authorization");
		if (!authHeader) {
			setResponseStatus(event, 401);

			return {
				success: false,
				message: "Unauthorized",
			};
		}

		// Make request to external API
		const response = await $fetch<FrontApiResponse>(`${config.api.baseURL}/api/v1/tournament/join`, {
			ignoreResponseError: true,
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: authHeader,
				Secret: "anothersupersecret",
			},
			body: {
				tournament_id: tournamentId,
				ip: getRequestIP(event) || "127.0.0.1",
			},
		});
		// console.log(response);

		if (!response.success) {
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
		console.error("Error join tournaments :", error);

		throw createError({
			statusCode: error.statusCode || 500,
			statusMessage: error.message || "Failed to join tournaments",
		});
	}
});
