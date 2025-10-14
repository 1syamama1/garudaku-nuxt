import type { ApiResponse, Event, EventCategory } from "#shared/types/api";

export const useEvents = () => {
	const authStore = useAuthStore();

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

	const fetchEventCategories = async () => {
		const { data, error } = await useFetch<ApiResponse<EventCategory[]>>("/api/events/categories");

		if (error.value) {
			console.error("Error fetching event categories:", error.value);
		}

		if (data.value?.success) {
			eventCategories.value = data?.value?.data;
		}
	};

	const fetchTournaments = async () => {
		const { data, error } = await useFetch<ApiResponse<Tournament[]>>("/api/tournaments/lists", {
			headers: {
				Authorization: `Bearer ${authStore.accessToken}`,
			},
		});

		if (error.value) {
			console.error("Error fetching tournaments:", error.value);
		}

		if (data.value?.success) {
			tournaments.value = data?.value?.data;
		} else {
			tournaments.value = [];
		}
	};

	const fetchTournamentDetail = async (id: string) => {
		const { data, error } = await useFetch<ApiResponse<Tournament>>(`/api/tournaments/${id}`);

		if (error.value) {
			console.error("Error fetching tournament detail:", error.value);
		}

		return data.value;
	};

	const joinTournament = async (tournamentId: string) => {
		const response = await $fetch<ApiResponse<{ join_url: string }>>("/api/tournaments/join", {
			ignoreResponseError: true,
			method: "POST",
			headers: {
				Authorization: `Bearer ${authStore.accessToken}`,
			},
			body: {
				tournamentId: tournamentId,
			},
		});

		if (!response.success) {
			return {
				success: false,
				data: null,
				message: response.message,
			};
		}

		if (!response.data) {
			return {
				success: false,
				data: response.data,
				message: "Failed to join tournament",
			};
		}

		return response;
	};

	callOnce(async () => {
		await Promise.all([fetchEvents(), fetchEventCategories(), fetchTournaments()]);
	});

	return {
		events,
		eventCategories,
		tournaments,
		joinTournament,

		fetchEvents,
		fetchEventCategories,
		fetchTournaments,
		fetchTournamentDetail,
	};
};
