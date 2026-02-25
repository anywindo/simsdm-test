export const APP_NAME = 'SIMSDM';
export const APP_DESCRIPTION = 'Sistem Informasi Manajemen Sumber Daya Manusia';

export const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

export const PAGINATION_DEFAULT_SIZE = 15;

export const ALLOWED_FILE_TYPES = {
    document: ['.pdf'],
    image: ['.png', '.jpg', '.jpeg'],
    all: ['.pdf', '.png', '.jpg', '.jpeg'],
};

export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
