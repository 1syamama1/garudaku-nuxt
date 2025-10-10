// Base API Response structure
export interface ApiResponse<T> {
	data: T;
	success: boolean;
	message?: string;
}

export interface ApiListResponse<T> {
    data: {
        list: T[];
    };
    success: boolean;
    message?: string;
}


// Event types
export interface Event {
	id: number;
	title: string;
	description: string;
	image_url: string;
	start_datetime: string;
	end_datetime: string;
	location: string;
	offline_address: string;
	url: string;
	background_vertical: string;
	is_featured: boolean;
	is_published: boolean;
}

// News types
export interface NewsItem {
	label: string;
	image: string;
	link: string;
	tags: string[];
	posttime: string;
}

// Tournament types
export interface Tournament {
	title: string;
	link: string;
	status: string;
	category: string;
	banner: string;
	game_icon: string;
	prizepool: string;
	slots: string;
	slots_current: number;
	slots_total: number;
	is_featured: boolean;
	date: string;
	time: string;
}

// Event categories
export type EventCategory = string;
