import type { ApiResponse, Event, EventCategory } from "#shared/types/api";

export const useEvents = () => {
	const events = useState<Event[]>("events");
	const eventCategories = useState<EventCategory[]>("eventCategories");
	const tournaments = useState<Tournament[]>("tournaments");

	const fetchEvents = async () => {
		const { data, error } = await useFetch<ApiResponse<Event[]>>("/api/events");

		if (error.value) {
			console.error("Error fetching events:", error.value);
		}

		if (data.value?.success) {
			events.value = data?.value?.data;
		}
	};

	const fetchCategories = async () => {
		const { data, error } = await useFetch<ApiResponse<EventCategory[]>>("/api/events/categories");

		if (error.value) {
			console.error("Error fetching event categories:", error.value);
		}

		if (data.value?.success) {
			eventCategories.value = data?.value?.data;
		}
	};

	const fetchTournaments = async () => {
		const { data, error } = await useFetch<ApiResponse<Tournament[]>>("/api/tournaments");

		if (error.value) {
			console.error("Error fetching tournaments:", error.value);
		}

		if (data.value?.success) {
			tournaments.value = data?.value?.data;
		}
	};

	callOnce(async () => {
		await Promise.all([fetchEvents(), fetchCategories(), fetchTournaments()]);
	});

	return {
		events,
		eventCategories,
		tournaments,
	};
};
