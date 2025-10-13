import { FrontApiResponse } from "~~/server/types/api-response";
import { Tournament } from "~~/shared/types/api";

export default defineEventHandler(async event => {
	try {
		const config = useRuntimeConfig(event);

		const authHeader = getRequestHeader(event, "Authorization");
		if (!authHeader) {
			setResponseStatus(event, 401);

			return {
				success: false,
				message: "Unauthorized",
			};
		}

		// Make request to external API
		const response = await $fetch<FrontApiResponse<{ list: Tournament[] }>>(`${config.api.baseURL}/api/v1/tournament/list`, {
			method: "GET",
			headers: {
				"Content-Type": "application/json",
				Authorization: authHeader,
			},
		});

		if (!response.success) {
			setResponseStatus(event, 400);

			return {
				success: false,
				message: response.message,
			};
		}

		const tournaments = response.data?.list || [];
		// sort by start time
		tournaments.sort((a, b) => new Date(b.start_time).getTime() - new Date(a.start_time).getTime());

		// Return the response data
		return {
			success: true,
			data: tournaments,
		};
	} catch (error: any) {
		console.error("Error fetching tournaments from external API:", error);

		throw createError({
			statusCode: error.statusCode || 500,
			statusMessage: error.message || "Failed to fetch tournaments from external API",
		});
	}
});
