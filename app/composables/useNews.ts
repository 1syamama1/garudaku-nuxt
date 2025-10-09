import type { ApiResponse, NewsItem } from "#shared/types/api";

export const useNews = () => {
	const news = useState<NewsItem[]>("news");

	const fetchNews = async () => {
		const { data, error } = await useFetch<ApiResponse<NewsItem[]>>("/api/news");

		if (error.value) {
			console.error("Error fetching news:", error.value);
		}

		if (data.value?.success) {
			news.value = data.value.data;
		}
	};

	callOnce(fetchNews);

	return {
		news,
	};
};
