import { FrontApiResponse } from "~~/server/types/api-response";
import { Tournament } from "~~/shared/types/api";

export default defineEventHandler(async event => {
	try {
		const config = useRuntimeConfig(event);

		// Make request to external API
		const response = await $fetch<FrontApiResponse<{ list: Tournament[] }>>(`/api/v1/tournament/list`, {
			baseURL: config.api.baseURL,
			method: "GET",
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${config.api.clientToken}`,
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
