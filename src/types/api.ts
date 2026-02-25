/**
 * Standard API response structure from Laravel backend.
 * All API endpoints must return this contract.
 */
export interface ApiResponse<T = unknown> {
    success: boolean;
    data: T;
    message: string;
    errors?: Record<string, string[]>;
}

/**
 * Paginated list response from Laravel.
 */
export interface PaginatedResponse<T> {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
}

/**
 * Standard query params for paginated list endpoints.
 */
export interface PaginationParams {
    page?: number;
    per_page?: number;
    search?: string;
    sort_by?: string;
    sort_order?: 'asc' | 'desc';
    [key: string]: string | number | boolean | undefined;
}
