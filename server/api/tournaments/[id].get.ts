import { FrontApiResponse } from "~~/server/types/api-response";
import { Tournament } from "~~/shared/types/api";

export default defineEventHandler(async event => {
	try {
		const config = useRuntimeConfig(event);

		const tournamentId = getRouterParam(event, "id");

		if (!tournamentId) {
			setResponseStatus(event, 400);

			return {
				success: false,
				data: null,
				message: "Missing tournament ID",
			};
		}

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
				data: null,
				message: response.message,
			};
		}

		const result = response.data?.list?.find(tournament => tournament.id === tournamentId);

		if (!result) {
			setResponseStatus(event, 404);

			return {
				success: false,
				data: null,
				message: "Tournament not found",
			};
		}

		// Return the response data
		return {
			success: true,
			data: result,
			message: "Tournament fetched successfully",
		};
	} catch (error: any) {
		console.error("Error fetching tournaments from external API:", error);

		throw createError({
			statusCode: error.statusCode || 500,
			statusMessage: error.message || "Failed to fetch tournaments from external API",
		});
	}
});
