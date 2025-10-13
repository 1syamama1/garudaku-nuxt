import type { ApiResponse, Event, EventCategory } from "#shared/types/api";

export const useEvents = () => {
	const authStore = useAuthStore();

	const events = useState<Event[]>("events");
	const eventCategories = useState<EventCategory[]>("eventCategories");
	const tournaments = useState<Tournament[]>("tournaments");
	const tournamentsUrl = useState<string>("tournamentsUrl");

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

	const joinTournament = async (tournamentId: number) => {
		console.log(tournamentId);

		const { data: response, error } = await useFetch<ApiResponse<any>>("/api/tournaments/join", {
			method: "POST",
			headers: {
				Authorization: `Bearer ${authStore.accessToken}`,
			},
			body: {
				tournamentId: tournamentId,
			},
		});

		if (error.value) {
			return {
				success: false,
				data: null,
				message: error.value?.data.message,
			};
		}

		if (!response.value) {
			return {
				success: false,
				data: null,
				message: "Failed to join tournament",
			};
		}

		return response.value;
	};

	callOnce(async () => {
		await Promise.all([fetchEvents(), fetchCategories(), fetchTournaments()]);
	});

	return {
		events,
		eventCategories,
		tournaments,
		tournamentsUrl,
		joinTournament,
	};
};
