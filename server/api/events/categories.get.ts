import type { ApiResponse, EventCategory } from "#shared/types/api";

export default defineEventHandler(async (event): Promise<ApiResponse<EventCategory[]>> => {
	const eventCategories: EventCategory[] = [
		"Semua",
		"Segera",
		// "Lokapala",
		// "PUBG Mobile",
		// "PES",
		// "Free Fire",
		// "Mobile Legends",
		// "Valorant",
		// "Apex Legends",
		// "Call of Duty",
		// "Fortnite",
		// "Overwatch",
		// "League of Legends",
	];

	return {
		data: eventCategories,
		success: true,
	};
});
