export interface FrontApiResponse<T = any> {
	success: boolean;
	message?: string;
	data?: T | null;
	errors?: any;
}
