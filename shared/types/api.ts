// Base API Response structure
export interface ApiResponse<T> {
	data: T;
	success: boolean;
	message?: string;
}

// Event/Tournament types
export interface Event {
	label: string;
	image: string;
	link: string;
	category?: string;
}

// News types
export interface NewsItem {
	label: string;
	image: string;
	link: string;
	tags: string[];
	posttime: string;
}

// Event categories
export type EventCategory = string;


