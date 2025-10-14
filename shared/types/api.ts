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
	id: string;
	room_id?: number;
	room_name: string;
	user_id?: number;
	status: string;
	game_type: string;
	game_icon?: string;
	min_bet: string;
	onlinex_sum: string;
	onlinex_active: string;
	fee?: number;
	template: string;
	server: string;
	timer?: string;
	curr?: string;
	network?: string;
	max_bet: string;
	start_time: string;
	open_register: string;
	close_register: string;
	min_ready: string;
	created_at: string;
	updated_at: string;
}

// Event categories
export type EventCategory = string;
